# Pod People

Static, responsive avatar library for the pod.

Open [index.html](./index.html) directly, or serve the folder for the download and
face-normalization interactions:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

Current assets live in `source/` (original photos) and `reference/` (approved
style examples). The people-and-asset manifest is at the top of `app.js`; add a
new file there when a source photo or generated avatar is ready.

The Style sheet in the interface stores the matching generation recipes. New
images should be compared with 8–10 approved examples before being added to the
library.
