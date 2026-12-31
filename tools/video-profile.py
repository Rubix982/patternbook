"""Profile a video's defaults: size, length, cuts, how much moves, how long it holds still, and its colours.

Built for C-044 (what an unguided agent's explainer video defaults to). Reads the video with ffmpeg and reports:
  format        size, frame rate, length, codec, pixel format, whether there is an audio track
  cuts          hard cuts (ffmpeg's scene score above 0.3)
  scenes        changes of scene by any means (a cut, a fade, a wipe): moments where over half of what is drawn (pixels
                away from the ground colour) differs from half a second before, merged within 1 s; and the median
                scene length between them
  motion        per frame, the share of pixels that changed since the frame before (grey, 1/5 size, change > 12/255):
                still = under 0.2% changed; large = over 25% changed; moving = frames where over 30% of what is
                drawn jumps by more than 60/255 (things sliding, not fading)
  holds         stretches of at least 1 s with every frame still: a reader's chance to read
  colours       the most common colours over one frame a second (4 bits a channel), the ground first, and
                saturated mid-lightness colours as accents with their hue
and writes a contact sheet (one frame every 2 s) for reading by eye: what moves, words on screen, type size.

Usage: .venv/bin/python -I tools/video-profile.py video.mp4 [more.mp4 ...] [--out DIR] [--mask "x0,y0,x1,y1;..."]
       (needs numpy and Pillow from requirements.txt, and ffmpeg/ffprobe on PATH)
"""
import colorsys
import json
import pathlib
import re
import subprocess
import sys
from collections import Counter

import numpy as np
from PIL import Image, ImageDraw

SCALE = 5            # motion is measured at 1/5 size
CHANGE = 12          # a pixel has changed if its grey value moved more than this (of 255)
STILL, LARGE = 0.002, 0.25
MOVE = 60             # a drawn pixel has moved if it jumps by more than this (of 255) in one frame
SCENE = 0.5           # a scene changes when half the drawn content differs from half a second before
SHEET_EVERY_S, SHEET_COLS, THUMB_W = 2.0, 6, 270


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)],
                         capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    v = next(s for s in d["streams"] if s["codec_type"] == "video")
    num, den = (int(x) for x in v["r_frame_rate"].split("/"))
    return {"width": v["width"], "height": v["height"], "fps": round(num / den, 3),
            "duration_s": round(float(d["format"]["duration"]), 3), "codec": v["codec_name"],
            "pix_fmt": v.get("pix_fmt"), "audio": any(s["codec_type"] == "audio" for s in d["streams"]),
            "size_mb": round(int(d["format"]["size"]) / 1e6, 2)}


def cuts(path):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-vf",
                          "select='gt(scene,0.3)',metadata=print:file=-", "-an", "-f", "null", "-"],
                         capture_output=True, text=True).stdout
    return [round(float(t), 3) for t in re.findall(r"pts_time:([\d.]+)", err)]


def frames(path, w, h, scale=1, gray=False):
    """Yield frames as numpy arrays, decoded by ffmpeg at 1/scale size."""
    fw, fh = w // scale, h // scale
    fmt, ch = ("gray", 1) if gray else ("rgb24", 3)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(path), "-vf", f"scale={fw}:{fh}", "-f", "rawvideo",
                          "-pix_fmt", fmt, "-"], stdout=subprocess.PIPE)
    n = fw * fh * ch
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        a = np.frombuffer(b, np.uint8)
        yield a.reshape(fh, fw) if gray else a.reshape(fh, fw, 3)
    p.wait()


def motion(path, info, mask=None):
    """mask: boxes (x0, y0, x1, y1) in the video's pixels left out of per_frame_changed_outside, such as the captions,
    whose own changes say nothing about whether the picture moves."""
    changed, outside, moved, prev, ring, half, mk = [], [], [], None, [], [], None
    lag = max(1, round(info["fps"] / 2))
    for f in frames(path, info["width"], info["height"], SCALE, gray=True):
        f = f.astype(np.int16)
        if mk is None:
            mk = np.zeros(f.shape, bool)
            for x0, y0, x1, y1 in mask or []:
                mk[max(0, int(y0 // SCALE)):int(-(-y1 // SCALE)), max(0, int(x0 // SCALE)):int(-(-x1 // SCALE))] = True
        if prev is None:
            changed.append(0.0); outside.append(0.0)
        else:
            d = np.abs(f - prev) > CHANGE
            changed.append(float(d.mean()))
            outside.append(float(d[~mk].mean()) if (~mk).any() else 0.0)
        # moved: the share of what is drawn that jumps by more than MOVE between two frames. A fade changes every drawn
        # pixel a little each frame and stays under it; a sheet or text sliding takes pixels from ground to ink at once,
        # even when the sheet is the ground's colour and so changes few pixels of the whole frame (C-045).
        if prev is None:
            moved.append(0.0)
        else:
            gr = np.bincount(f.ravel().clip(0, 255)).argmax()
            drawn = (np.abs(f - gr) > 20) | (np.abs(prev - gr) > 20)
            moved.append(float((np.abs(f - prev) > MOVE).sum() / drawn.sum()) if drawn.mean() > 0.005 else 0.0)
        if len(ring) == lag:
            g = ring[0]
            ground = np.bincount(f.ravel().clip(0, 255)).argmax()
            content = (np.abs(f - ground) > 20) | (np.abs(g - ground) > 20)
            # almost nothing drawn (a first word appearing) isn't a change of scene
            half.append(float((np.abs(f - g) > CHANGE).sum() / content.sum()) if content.mean() > 0.005 else 0.0)
        else:
            half.append(0.0)
        ring = (ring + [f])[-lag:]
        prev = f
    fps, n = info["fps"], len(changed)
    scene_at, last = [], -10 * fps
    for i, h in enumerate(half):
        if h > SCENE and i - last > fps:
            scene_at.append(round(i / fps, 2))
        if h > SCENE:
            last = i
    still = [c < STILL for c in changed]
    holds, run = [], 0
    for s in still + [False]:
        if s:
            run += 1
        else:
            if run >= fps:
                holds.append(round(run / fps, 2))
            run = 0
    bounds = [0.0] + scene_at + [n / fps]
    lengths = [round(b - a, 2) for a, b in zip(bounds, bounds[1:])]
    return {"frames": n, "scene_changes_at_s": scene_at, "scenes": len(lengths),
            "median_scene_s": float(np.median(lengths)),
            "still_share": round(sum(still) / n, 3),
            "large_motion_share": round(sum(c > LARGE for c in changed) / n, 3),
            "moving_share": round(sum(x > 0.3 for x in moved) / n, 3),
            "median_changed_share_when_moving": round(float(np.median([c for c in changed if c >= STILL] or [0])), 4),
            "holds_over_1s": len(holds), "hold_seconds_total": round(sum(holds), 2),
            "longest_hold_s": max(holds, default=0),
            "per_second_changed_share": [round(float(np.mean(changed[i:i + int(fps)])), 4)
                                         for i in range(0, n, int(fps))],
            "per_frame_changed_outside": [round(x, 4) for x in outside]}


def colours(path, info):
    """Colours over one frame a second, binned at 4 bits a channel; each bin also keeps the mean of its real pixels, so
    near-black grounds keep their hue (a 4-bit bin turns #10191b into #111111)."""
    every = max(1, round(info["fps"]))
    count = np.zeros(4096, np.int64)
    sums = np.zeros((4096, 3), np.float64)
    for i, f in enumerate(frames(path, info["width"], info["height"], 4)):
        if i % every:
            continue
        px = f.reshape(-1, 3)
        q = px >> 4
        keys = (q[:, 0].astype(np.int32) << 8) | (q[:, 1].astype(np.int32) << 4) | q[:, 2]
        count += np.bincount(keys, minlength=4096)
        for c in range(3):
            sums[:, c] += np.bincount(keys, weights=px[:, c], minlength=4096)
    total = int(count.sum())

    def colour(k):
        rgb = tuple(int(round(v)) for v in sums[k] / count[k])
        h, l, s = colorsys.rgb_to_hls(*(x / 255 for x in rgb))
        return {"hex": "#%02x%02x%02x" % rgb, "share": round(int(count[k]) / total, 4), "hue": round(h * 360),
                "light": round(l, 3), "sat": round(s, 2)}

    order = np.argsort(-count)
    top = [colour(k) for k in order[:8] if count[k]]
    accents = []
    for k in order[:400]:
        if not count[k]:
            break
        c = colour(k)
        if c["sat"] > 0.45 and 0.25 < c["light"] < 0.75 and c["share"] > 0.0005:
            accents.append({key: c[key] for key in ("hex", "share", "hue")})
        if len(accents) == 6:
            break
    return {"ground": top[0]["hex"], "ground_hue": top[0]["hue"], "ground_light": top[0]["light"],
            "ground_sat": top[0]["sat"], "top": top, "accents": accents}


def sheet(path, info, out):
    every = round(info["fps"] * SHEET_EVERY_S)
    th = round(THUMB_W * info["height"] / info["width"])
    thumbs = []
    for i, f in enumerate(frames(path, info["width"], info["height"], 1)):
        if i % every == 0:
            im = Image.fromarray(f).resize((THUMB_W, th), Image.LANCZOS)
            ImageDraw.Draw(im).text((6, 4), f"{i / info['fps']:.0f}s", fill=(255, 0, 255))
            thumbs.append(im)
    rows = -(-len(thumbs) // SHEET_COLS)
    s = Image.new("RGB", (SHEET_COLS * (THUMB_W + 6) + 6, rows * (th + 6) + 6), (128, 128, 128))
    for j, im in enumerate(thumbs):
        s.paste(im, (6 + (j % SHEET_COLS) * (THUMB_W + 6), 6 + (j // SHEET_COLS) * (th + 6)))
    s.save(out)
    return str(out)


def main(argv):
    out_dir = None
    if "--out" in argv:
        i = argv.index("--out")
        out_dir = pathlib.Path(argv[i + 1])
        argv = argv[:i] + argv[i + 2:]
    mask = None
    if "--mask" in argv:   # "x0,y0,x1,y1;x0,y0,x1,y1": boxes left out of per_frame_changed_outside
        i = argv.index("--mask")
        mask = [tuple(float(v) for v in b.split(",")) for b in argv[i + 1].split(";") if b]
        argv = argv[:i] + argv[i + 2:]
    results = {}
    for v in argv:
        v = pathlib.Path(v)
        info = probe(v)
        c = cuts(v)
        bounds = [0.0] + c + [info["duration_s"]]
        shots = [round(b - a, 2) for a, b in zip(bounds, bounds[1:])]
        r = {"format": info, "cuts_at_s": c, "shots": len(shots), "median_shot_s": float(np.median(shots)),
             "motion": motion(v, info, mask), "colours": colours(v, info)}
        d = out_dir or v.parent
        d.mkdir(parents=True, exist_ok=True)
        r["contact_sheet"] = sheet(v, info, d / f"{v.parent.name}-{v.stem}-sheet.png")
        results[str(v)] = r
        m = r["motion"]
        print(f"{v}\n  {info['width']}x{info['height']} {info['fps']}fps {info['duration_s']}s {info['codec']} "
              f"audio={info['audio']}  cuts {len(c)}  scenes {r['motion']['scenes']} (median {r['motion']['median_scene_s']}s)\n"
              f"  still {m['still_share']:.0%}  large motion {m['large_motion_share']:.0%}  "
              f"holds>1s {m['holds_over_1s']} ({m['hold_seconds_total']}s, longest {m['longest_hold_s']}s)\n"
              f"  ground {r['colours']['ground']}  accents "
              + " ".join(f"{a['hex']}({a['hue']}°)" for a in r["colours"]["accents"]))
    if out_dir:
        (out_dir / "profile.json").write_text(json.dumps(results, indent=1))
    return results


if __name__ == "__main__":
    main(sys.argv[1:])
