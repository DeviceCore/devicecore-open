# Getting Started

Install the free packages:

```bash
pnpm add @devicecore/core @devicecore/react @devicecore/frames-free
```

Render a screenshot inside a free frame:

```tsx
import { DeviceFrame } from "@devicecore/react";

export function Example() {
  return (
    <DeviceFrame
      deviceId="apple/phone/iphone-17"
      color="black"
      src="/screens/home.png"
    />
  );
}
```

Only the free MVP catalog is available without a DeviceCore API key. Unavailable variants such as `iphone-17-pro`, `pixel-10-pro`, and `galaxy-s26-ultra` resolve to `undefined`.

The current checked-in SVG assets are contract placeholders and are not release-final frame art. Final release frame art must be produced by DeviceCore's 3D render pipeline.
