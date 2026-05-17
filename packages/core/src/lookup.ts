import { freeDevices, freeFrameAssets } from "./free-catalog.js";
import type {
  DeviceCoreDevice,
  DeviceCoreDeviceId,
  DeviceCoreDeviceInput,
  DeviceCoreFrameAsset,
  DeviceCoreView,
} from "./types.js";

export function slugifyDeviceToken(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\+/g, " plus ")
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function getAllDevices(): readonly DeviceCoreDevice[] {
  return freeDevices;
}

export function getDevice(id: string): DeviceCoreDevice | undefined {
  return freeDevices.find((device) => device.id === id);
}

export function resolveDevice(
  input: DeviceCoreDeviceInput,
): DeviceCoreDevice | undefined {
  if (typeof input === "string") {
    return (
      getDevice(input) ??
      freeDevices.find((device) =>
        device.aliases
          .map(slugifyDeviceToken)
          .includes(slugifyDeviceToken(input)),
      )
    );
  }

  if (input.id) {
    return getDevice(input.id);
  }

  const manufacturer = input.manufacturer
    ? slugifyDeviceToken(input.manufacturer)
    : undefined;
  const deviceType = input.deviceType
    ? slugifyDeviceToken(input.deviceType)
    : undefined;
  const model = input.model ? slugifyDeviceToken(input.model) : undefined;

  return freeDevices.find(
    (device) =>
      (!manufacturer || device.manufacturerSlug === manufacturer) &&
      (!deviceType || device.deviceType === deviceType) &&
      (!model ||
        device.modelSlug === model ||
        device.aliases.map(slugifyDeviceToken).includes(model)),
  );
}

export function getFrameAsset(
  deviceId: DeviceCoreDeviceId | string,
  options: { color?: string; view: DeviceCoreView },
): DeviceCoreFrameAsset | undefined {
  const device = getDevice(deviceId);
  if (!device) {
    return undefined;
  }

  const colorSlug = options.color
    ? slugifyDeviceToken(options.color)
    : device.defaultColorSlug;
  const color = device.colors.find((candidate) => candidate.slug === colorSlug);
  if (!color || !color.views.includes(options.view)) {
    return undefined;
  }

  return freeFrameAssets.find(
    (asset) =>
      asset.deviceId === device.id &&
      asset.colorSlug === color.slug &&
      asset.view === options.view,
  );
}

export function getFrameSurface(
  deviceId: DeviceCoreDeviceId | string,
  view: DeviceCoreView,
  color?: string,
) {
  return getFrameAsset(
    deviceId,
    color === undefined ? { view } : { color, view },
  )?.surface;
}

export function isReleaseEligibleFrameAsset(
  asset: DeviceCoreFrameAsset,
): boolean {
  return (
    asset.assetSource === "devicecore-3d-render" &&
    asset.releaseEligible &&
    asset.surface?.source === "model-projection"
  );
}
