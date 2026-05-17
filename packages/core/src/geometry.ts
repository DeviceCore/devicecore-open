import type {
  DeviceCoreInsets,
  DeviceCoreRect,
  DeviceCoreSurfaceGeometry,
} from "./types.js";

export function rectToPercent(
  rect: DeviceCoreRect,
  canvas: { width: number; height: number },
) {
  return {
    left: `${(rect.x / canvas.width) * 100}%`,
    top: `${(rect.y / canvas.height) * 100}%`,
    width: `${(rect.width / canvas.width) * 100}%`,
    height: `${(rect.height / canvas.height) * 100}%`,
  };
}

export function deriveSurfaceSafeAreaInsets(
  surface: DeviceCoreSurfaceGeometry,
): DeviceCoreInsets {
  return {
    top: surface.safeArea.y - surface.surfaceBox.y,
    right:
      surface.surfaceBox.x +
      surface.surfaceBox.width -
      (surface.safeArea.x + surface.safeArea.width),
    bottom:
      surface.surfaceBox.y +
      surface.surfaceBox.height -
      (surface.safeArea.y + surface.safeArea.height),
    left: surface.safeArea.x - surface.surfaceBox.x,
  };
}
