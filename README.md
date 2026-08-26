# Pod People

Static, responsive avatar library for the pod.

Open [index.html](./index.html) directly, or serve the folder for the download and
face-normalization interactions:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

Current assets live in `source/` (original photos) and `reference/` (approved
style examples). Originals are kept permanently, with quality-80 WebP companions
used by the library. The people-and-asset manifest is at the top of `app.js`;
add a new file there when a source photo or generated avatar is ready, then make
a WebP with the same basename.

The `reference/` folder also holds the approved visual examples for each style.
For every new render, always send that person's original source photo together
with the fixed, original style references for the row. Do not use an expanding
pool of recent generations as the primary style input; it causes drift and
samey-looking results. Existing avatars are secondary calibration checks only.

## Avatar versions

Every rendered avatar is archived at `reference/versions/<style>/<person>/vN.ext`.
The matrix always uses the latest version; opening an image reveals its version
links only when multiple versions exist. Never overwrite an archived file. When adding a new render, save it as
the next `vN` filename and add the full version path list to `VERSION_PATHS` near
the top of `app.js` (for example, `'clark:kiddo': ['reference/versions/kiddo/clark/v1.webp', 'reference/versions/kiddo/clark/v2.webp']`). The source-photo row is kept separate from this generated-avatar history.
