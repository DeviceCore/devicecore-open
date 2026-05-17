# Render Pipeline Contract

Final DeviceCore frame art must be rendered from reviewed 3D model inputs. Front screen placement must be projected from the model's `displaySurface` using the same camera profile as the render.

The free package now includes copied PNG assets from the internally approved 3D render cache. These assets are not public-release eligible until the separate rights and final release gates pass:

```json
{
  "assetSource": "devicecore-3d-render",
  "releaseEligible": false
}
```

Use `pnpm assets:sync:free` to refresh the package assets from `devicecore-platform/.private/internal-assets` after the platform render reviews have been approved internally.

Next implementation step: complete rights/provenance review and public release approval before any asset is marked `releaseEligible: true`.
