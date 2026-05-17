import { DeviceFrame } from "@devicecore/react";

export function RenderScreenshotExample() {
  return (
    <DeviceFrame
      deviceId="apple/phone/iphone-17"
      color="black"
      src="/screenshots/example-home.png"
      style={{ width: 320 }}
    />
  );
}
