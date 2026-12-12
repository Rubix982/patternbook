# runs/c046/detail.py: how much of a picture's fine detail survives a style.
# Detail = brightness band-passed between 1.2 and 3.5 px (at 600 px on the long side): fine edges, eyes, lettering.
# The score is the Pearson r between the output's band and the input's, over the middle of the frame (the central 60 %
# each way, where every style paints), so an unfinished edge isn't counted as lost detail.
#   python3 -I runs/c046/detail.py <dir with <style>/<picture>.png> [style ...]
import sys, os
import numpy as np
from PIL import Image, ImageFilter
root = os.path.dirname(os.path.abspath(__file__)); pics_dir = os.path.join(root, '..', '..', 'engine', 'check', 'pictures')
def band(path, size):
    im = Image.open(path).convert('L').resize(size, Image.LANCZOS)
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.2)), float); b = np.asarray(im.filter(ImageFilter.GaussianBlur(3.5)), float)
    return a - b
def score(out, src):
    s = Image.open(src).size
    A, B = band(out, s), band(src, s); h, w = A.shape
    A = A[int(.2*h):int(.8*h), int(.2*w):int(.8*w)].ravel(); B = B[int(.2*h):int(.8*h), int(.2*w):int(.8*w)].ravel()
    return float(np.corrcoef(A, B)[0, 1])
d = sys.argv[1]; styles = sys.argv[2:] or sorted(os.listdir(d))
names = ['portrait', 'earthrise', 'launch-pad', 'border-at-night', 'saturn-rings']
for st in styles:
    if not os.path.isdir(os.path.join(d, st)): continue
    r = [score(os.path.join(d, st, n + '.png'), os.path.join(pics_dir, n + '.png')) for n in names]
    print(f'{st:14s} median {np.median(r):.3f}   ' + '  '.join(f'{n} {x:.3f}' for n, x in zip(names, r)))
