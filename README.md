# Johan Martínez — Mechatronics Portfolio

[View the live portfolio](https://alarcon-johan.github.io/portafolio/)

An interactive portfolio featuring mechanical design, robotics, embedded systems and computer vision projects. Visitors can inspect four CAD assemblies in a browser-based 3D viewer.

## Featured projects

| Project | Focus |
| --- | --- |
| **DFNTIVE** | Bionic hand design combining mechanical actuation, embedded control and vision-guided movement. |
| **HUGH** | Robotic hand and forearm CAD assembly. A separate design from DFNTIVE. |
| **Nopal processing machine** | Mechanical transmission and roller assembly, with an automated adjustment concept. |
| **QDD1** | Robotic actuator CAD concept exploring a brushless motor, drive electronics and mechanical reduction. |

The 3D models show design work and project development. They should not be interpreted as evidence of clinical certification, production validation or measured performance.

## Technology

- **Portfolio:** HTML, CSS, JavaScript and WebGL 2
- **Build script:** Python 3
- **3D assets:** GLB models prepared from CAD assemblies
- **Hosting:** GitHub Pages

The published GLB files are optimized for visual inspection. They currently use uniform materials and do not expose individual mechanical components for animation or exploded views. Original STEP and Fusion 360 files are not included in this repository.

## Run locally

From the repository root:

```bash
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Open **http://localhost:8000/**. Run the build command again after changing site content, then refresh the browser. Stop the server with `Ctrl+C`.

No package installation, CDN or backend is required.

## Project structure

```text
site/                 Website source, content and media
public/models/        Four GLB models used by the viewer
scripts/build.py      Validates the models and generates dist/
.github/workflows/    GitHub Pages deployment workflow
dist/                 Generated output; not committed to Git
```

## Edit the portfolio

- General English copy: `site/index.html`
- Translations and profile details: `site/content.js`
- Project chapters: `site/projects.json`
- Photos and videos: `site/assets/`
- 3D models: `public/models/`

Keep model filenames consistent with `site/projects.json` and `scripts/build.py`. The build validates that all four required GLB files are present.

## ASCII animations

The glowing turntables in each project card and the portrait in *About* are pre-rendered frames in `site/ascii/*.json`, played by `site/fx.js` only while visible (paused with reduced motion).

- Models: `pip install trimesh` then `python3 scripts/ascii_turntable.py public/models/QDD1_web.glb site/ascii/qdd.json 72 44 60` (add `z` as the last argument for Z-up models).
- Portrait: `scripts/ascii_portrait.py` (needs `rembg`) reads PNG frames from `/tmp/f/pf/`, extracted from the intro video with ffmpeg.

## Deployment

The site is published with GitHub Pages. After pushing changes to `main`, open **Actions → GitHub Pages → Run workflow** and select `main`. The workflow builds the site and deploys the contents of `dist/`.

## Contact

Visit the [portfolio](https://alarcon-johan.github.io/portafolio/) for current contact links and project details.

---

The designs, models, text and images in this repository are presented as portfolio work. No license granting reuse of these materials is included.
