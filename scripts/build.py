"""Copy the static portfolio and supported public assets to dist/."""
from pathlib import Path
from html import escape
import json
import shutil
import struct

root = Path(__file__).resolve().parents[1]
output = root / "dist"
models = root / "public" / "models"
required = {"HUGH6_web.glb", "Maquina_web.glb", "QDD1_web.glb", "DEFENITIVE_web.glb"}

for name in sorted(required):
    path = models / name
    with path.open("rb") as model:
        if struct.unpack("<4sII", model.read(12)) != (b"glTF", 2, path.stat().st_size):
            raise ValueError(f"Invalid GLB: {path}")

if output.exists():
    shutil.rmtree(output)
output.mkdir()
allowed = {".html", ".css", ".js", ".json", ".webp", ".png", ".jpg", ".jpeg", ".avif", ".mp4", ".webm"}
for source in (root / "site").rglob("*"):
    if source.is_file() and source.suffix.lower() in allowed:
        target = output / source.relative_to(root / "site")
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
(output / "models").mkdir()
for name in sorted(required):
    shutil.copy2(models / name, output / "models" / name)
(output / ".nojekyll").touch()

# Render the English chapters into HTML for first paint and indexing.
projects = json.loads((root / "site/projects.json").read_text())
if {project["model"] for project in projects} != required:
    raise ValueError("Project model filenames must match the four published GLBs.")
chapters = []
for project in projects:
    chapters.append(f'<article class="project" id="{escape(project["id"])}"><div class="project-copy">')
    for tag, key in [("p", "stage"), ("h3", "title"), ("p", "brief")]:
        chapters.append(f'<{tag}>{escape(project[key][0])}</{tag}>')
    chapters.extend(f"<p>{escape(pair[0])}</p>" for pair in project["details"])
    chapters.append("</div></article>")
page = output / "index.html"
page.write_text(page.read_text().replace("<!-- chapters -->", "".join(chapters)))
(output / "projects.js").write_text("export const projects = " + json.dumps(projects, ensure_ascii=False) + ";")
print("Built dist/ with all four required GLBs.")
