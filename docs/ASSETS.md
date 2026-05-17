# Asset Delivery

## CDN Mode

Use hosted immutable URLs from the manifest:

```ts
import { getFrameAsset } from "@devicecore/core";

const asset = getFrameAsset("google/phone/pixel-10", {
  color: "frost",
  view: "front",
});

console.log(asset?.src);
```

## Local Cache Mode

`@devicecore/frames-free` includes the small free frame assets under `assets/free`. They can be mirrored into your app and served from your own public directory:

```ts
import { createLocalAssetPath, freeFrames } from "@devicecore/frames-free";

const toLocalPath = createLocalAssetPath("/devicecore");
const localPaths = freeFrames.map(toLocalPath);
```

The free frame assets are internally approved 3D renders but remain blocked from public release eligibility until rights review is complete. Paid customer caching should use the private DeviceCore CLI and signed manifests. Do not bundle paid frames, raw manufacturer models, or the full asset corpus in npm packages.
