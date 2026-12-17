# src — the editable sources

`out88.html` is the single source of truth for the games app. It is edited directly (never generated) and everything else is built from it.

Build order:
1. `echo N > version.txt` — every push gets a new version number, never reuse one (the service worker caches by cache name).
2. `python3 bump.py` — rewrites `games/sw.js` cache name to `playgames-vN`.
3. `python3 build90.py` — reads `out88.html`, inlines `covers4.js` at the طاولة marker, stamps `<meta name="build">` and `window.__BUILD`, writes `out89.html`. That is the file that gets deployed as `games/index.html`.
4. `python3 push2.py "commit message"` — pushes every file in its FILES list to the repo `a17hm10ed2009-ui/-` on branch main. It needs the vault login "Instinct: GitHub push token (a17hm10ed2009-ui)" written to /home/sandbox/.vault/ first. Its guard refuses a build that lost one of 12 module markers.

Other files here:
- `kwfetch.py`, `kwfetch2.py`, `kwfetch3.py`, `kwfix.py`, `kwfix2.py`, `kwfix3.py` — fetch free-licence photos (Openverse, Wikimedia Commons) into `kw/*.webp` at 900x450 WebP and record source/licence in `kw/meta.json`.
- `kw-meta.json` — the photo metadata that `ATTRIBUTIONS.md` is generated from.
- If any file in `kw/` is added or removed, regenerate the `window.__KW_PHOTOS={...}` line in out88.html from the directory, or the app will 404 the image and fall back to the drawn scene.

Do not edit `games/index.html` in the repo directly: it is overwritten by every push.
