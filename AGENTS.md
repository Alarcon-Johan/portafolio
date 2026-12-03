# Repository Guidelines

## Project Structure & Module Organization

This repository currently contains portfolio assets only:

- `public/images/`: eight PNG images, including `1.png` and `Sin título.png`.
- `public/models/`: three GLB models: `HUGH6_web.glb`, `Maquina_web.glb`, and `QDD1_web.glb`.

No application source code, tests, dependency manifests, or build configuration are currently present. Keep images and models in their respective directories. Document any new application structure when introducing it.

## Build, Test, and Development Commands

No build, test, or development scripts are configured. Do not assume commands such as `npm install`, `npm test`, or `npm run build` are available.

Useful inspection commands from the repository root:

- `rg --files public`: list the asset files.
- `file public/images/* public/models/*`: inspect detected file formats, when the `file` utility is installed.

If application tooling is added, document its setup and exact commands here.

## Asset Style & Naming Conventions

Preserve existing filenames unless references in consuming projects have been checked. Paths and capitalization may be significant when deployed.

For new assets, prefer descriptive lowercase names with hyphens, such as `project-preview.png` or `machine-model.glb`. Avoid spaces and opaque names. Keep images as PNG and models as GLB unless a different format is explicitly needed.

No formatter, linter, programming language, or indentation convention is currently configured.

## Testing Guidelines

There is no automated test framework or coverage requirement. Before submitting assets, open each changed image and inspect each changed model in a compatible viewer. Check dimensions, transparency, model scale, orientation, materials, and textures as applicable. Compare file sizes to avoid unnecessary growth.

## Commit & Pull Request Guidelines

Git history is unavailable in this checkout, so existing commit conventions cannot be verified. Use concise imperative subjects, such as `Add machine preview image`.

Pull requests should describe the purpose, list changed asset paths, and include screenshots or viewer captures for visual changes. Link relevant issues and explain renames or substantial file-size increases.
