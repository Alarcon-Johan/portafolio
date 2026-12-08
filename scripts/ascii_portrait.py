import sys, glob, json, numpy as np
from PIL import Image, ImageFilter
from rembg import new_session, remove
s = new_session("u2net_human_seg")
W, H = 50, 42
ramp = np.array(list(" .,:-=+*#%@"))
frames = []
for p in sorted(glob.glob('/tmp/f/pf/*.png')):
    im = Image.open(p).convert('RGB')
    mask = remove(im, session=s, only_mask=True).resize((W, H), Image.BILINEAR)
    g = im.convert('L').filter(ImageFilter.EDGE_ENHANCE).resize((W, H), Image.LANCZOS)
    g = np.asarray(g, float) / 255; m = np.asarray(mask, float) / 255
    lo, hi = np.percentile(g[m > .5], [3, 97]); g = np.clip((g - lo) / (hi - lo + 1e-6), 0, 1)
    v = (0.15 + 0.85 * g ** 0.8) * m
    idx = (v * 10).round().astype(int); idx[(m > .5) & (idx == 0)] = 1
    frames.append("\n".join("".join(ramp[r]).rstrip() for r in idx))
json.dump({"w": W, "h": H, "fps": 10, "frames": frames}, open(sys.argv[1], 'w'), separators=(',', ':'))
print(frames[5]); print(frames[60])
