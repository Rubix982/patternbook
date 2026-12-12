# runs/c048/chroma.py: over the central 60 % of each picture, for each style folder given:
#   chroma   the median OKLab chroma (how saturated);
#   variety  the median distance in OKLab (a, b) from the colour around it, blurred over 8 px (how broken the colour is).
#   python3 -I runs/c048/chroma.py <dir with <style>/<picture>.png> ...
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
def oklab_chroma(rgb):
    c = rgb / 255.0; lin = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    M1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]])
    M2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468], [1.9779984951, -2.4285922050, 0.4505937099], [0.0259040371, 0.7827717662, -0.8086757660]])
    lab = np.cbrt(lin @ M1.T) @ M2.T
    return lab
names = ['portrait', 'earthrise', 'launch-pad', 'border-at-night', 'saturn-rings']
for d in sys.argv[1:]:
    r, v = [], []
    for n in names:
        a = np.asarray(Image.open(os.path.join(d, n + '.png')).convert('RGB'), float); h, w, _ = a.shape
        lab = oklab_chroma(a)
        A, B = lab[..., 1], lab[..., 2]
        dv = np.hypot(A - gaussian_filter(A, 8), B - gaussian_filter(B, 8))
        cut = (slice(int(.2*h), int(.8*h)), slice(int(.2*w), int(.8*w)))
        r.append(float(np.median(np.hypot(A, B)[cut]))); v.append(float(np.median(dv[cut])))
    print(f'{d:28s} chroma {np.median(r):.4f}  variety {np.median(v):.4f}   ' + '  '.join(f'{n} {x:.4f}/{y:.4f}' for n, x, y in zip(names, r, v)))
