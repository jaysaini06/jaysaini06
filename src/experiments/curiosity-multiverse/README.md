# Curiosity Multiverse • internal recovery archive

These are inactive, byte-preserved source trees. v7 is the original overview lab. v7.1 contains both Showcase and the full Immersive experience with journeys, search, history, panels, motifs, desktop and mobile geometry, and the Playwright suite. The .source suffix keeps files out of routing, TypeScript compilation and lint targets. Never import this directory into the application or copy it to public. Repository readers can see these files. They contain no private source documents.

The local recovery branch archive/curiosity-v7.1 points at 314b42b1d35564e1e5400ef32ec9df6912353c3c. It preserves the lab against the pre-integration project and lockfile. The independent V7 tarball remains at .qa/v71/v7-original.tgz on the original machine.

## Restore in a separate local checkout

From the repository root use a clean scratch checkout that contains this archive. Choose v7.1 for the complete lab or v7 for the original. The following command refuses to replace existing files.

```sh
python3 - v7.1 <<'PY'
from pathlib import Path
import sys
assert sys.argv[1] in ('v7', 'v7.1')
root = Path('src/experiments/curiosity-multiverse') / sys.argv[1]
pairs = [(f, f.relative_to(root).with_suffix('')) for f in root.rglob('*.source')]
assert pairs and not any(dest.exists() for _, dest in pairs)
for source, dest in pairs:
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(source.read_bytes())
PY
npm ci
npm run build
npm start -- --hostname 127.0.0.1 --port 3225
```

Alternatively, on the original machine use git worktree add --detach ../curiosity-recovery archive/curiosity-v7.1 to recover the original V7.1 project directly. Skip the Python step for that worktree.

Visit /lab/curiosity locally. In a second terminal, install the three Playwright browsers under .qa and run the restored scripts/curiosity.mjs with PLAYWRIGHT_BROWSERS_PATH=.qa. V7.1 résumé checks require the approved files and the résumé configuration appropriate to the checkout. Do not copy private originals or environment files. The retired-route test in scripts/universe.mjs targets the active homepage and should only run with the lab retired.

## Dependencies

Use the root package-lock.json, Next.js App Router, React, Lucide, Tailwind, local Fontsource assets, the root layout, CSS variables and Emphasis provider. The graph reads the shared academic, coursework, creative, profile and publication records. V7.1 uses the approved Downloads component. All orbital art is procedural SVG. No private assets, WebGL setup or external services are required. QA uses Playwright, its bundled video encoder and axe. Keep any restored route out of public builds pending new approval.
