# DeviceCore Open API

`@devicecore/core` exports:

- `getAllDevices()`
- `getDevice(id)`
- `resolveDevice(input)`
- `getFrameAsset(deviceId, { color, view })`
- `getFrameSurface(deviceId, view, color)`
- `freeFrameManifest`

Device identity is always:

```text
{manufacturerSlug}/{deviceType}/{modelSlug}
```

Public structured data is called **Specs**. DeviceCore does not expose a public arbitrary JSON blob for Specs.

Release-final frame screen placement comes from `DeviceCoreSurfaceGeometry`:

```ts
{
  source: "model-projection",
  projection: {
    modelSurface: "displaySurface",
    cameraProfile: "orthographic-front-v1",
    renderProfile: "free-phone-transparent-v1"
  }
}
```

The current free PNG frames are synced from internally approved 3D renders and keep `releaseEligible: false` until the separate public release gate has provenance, redistribution rights, rendered-derivative rights, production R2 presence, and final review approval.
