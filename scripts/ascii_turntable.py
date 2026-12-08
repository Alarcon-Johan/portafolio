"""Render a GLB as an ASCII turntable: python3 ascii_turntable.py model.glb out.json W H frames [up]"""
import sys, json, numpy as np, trimesh
src, out, W, H, N = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
up = sys.argv[6] if len(sys.argv) > 6 else 'y'
scene = trimesh.load(src, force='scene')
mesh = scene.to_geometry() if hasattr(scene, 'to_geometry') else scene.dump(concatenate=True)
pts, fi = trimesh.sample.sample_surface(mesh, 400000, seed=1)
nrm = mesh.face_normals[fi]
if up == 'z':  # convert Z-up to Y-up
    R = np.array([[1,0,0],[0,0,1],[0,-1,0]], float); pts = pts @ R.T; nrm = nrm @ R.T
pts = pts - (pts.max(0) + pts.min(0)) / 2
ramp = np.array(list(" .,:-=+*#%@"))
light = np.array([-.45, .6, .65]); light /= np.linalg.norm(light)
elev = np.radians(12)
Rx = np.array([[1,0,0],[0,np.cos(elev),-np.sin(elev)],[0,np.sin(elev),np.cos(elev)]])
# scale so the model fits for every angle
rad_xz = np.percentile(np.sqrt(pts[:,0]**2 + pts[:,2]**2), 99.7); hy = np.percentile(np.abs(pts[:,1]), 99.9)
aspect = 0.55  # char width / height
scale = min((W/2 - 1) / rad_xz, (H/2 - 1) / (hy * aspect)) * 0.97
frames = []
for k in range(N):
    t = 2 * np.pi * k / N
    Ry = np.array([[np.cos(t),0,np.sin(t)],[0,1,0],[-np.sin(t),0,np.cos(t)]])
    M = Rx @ Ry
    p = pts @ M.T; n = nrm @ M.T
    x = (p[:,0] * scale + W/2).astype(int)
    y = (-p[:,1] * scale * aspect + H/2).astype(int)
    ok = (x >= 0) & (x < W) & (y >= 0) & (y < H)
    x, y, z = x[ok], y[ok], p[ok,2]
    shade = 0.18 + 0.82 * np.abs(n[ok] @ light)
    cell = y * W + x
    order = np.lexsort((-z, cell))  # nearest (largest z toward viewer) first per cell
    cell_s = cell[order]; first = np.r_[True, cell_s[1:] != cell_s[:-1]]
    buf = np.zeros(W * H); zb = np.full(W * H, np.nan)
    zs = z[order][first]
    dn = (zs - zs.min()) / (np.ptp(zs) + 1e-9)
    buf[cell_s[first]] = shade[order][first] * (0.55 + 0.45 * dn)
    zb[cell_s[first]] = zs
    zg = zb.reshape(H, W); thr = 0.12 * rad_xz
    pad = np.pad(zg, 1, constant_values=np.nan)
    edge = np.zeros((H, W), bool)
    for dy, dx in ((0,1),(1,0),(1,2),(2,1)):
        nb = pad[dy:dy+H, dx:dx+W]
        edge |= ~np.isnan(zg) & (np.isnan(nb) | (np.abs(zg - nb) > thr))
    buf = buf.reshape(H, W); buf[edge] = np.maximum(buf[edge], 0.72); buf = buf.ravel()
    idx = np.clip((buf * (len(ramp) - 1)).round().astype(int), 0, len(ramp) - 1)
    idx[buf == 0] = 0
    idx[(buf > 0) & (idx == 0)] = 1
    g = ramp[idx].reshape(H, W)
    frames.append("\n".join("".join(r).rstrip() for r in g))
json.dump({"w": W, "h": H, "frames": frames}, open(out, "w"), separators=(",", ":"))
print(out, len(json.dumps(frames)) // 1024, "KB")
print(frames[0]); print(frames[N//4])
