import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const defaultInternalAssetRoot = path.resolve(
  repoRoot,
  "../devicecore-platform/.private/internal-assets",
);
const internalAssetRoot =
  process.env.DEVICECORE_INTERNAL_APPROVED_ASSET_ROOT ??
  defaultInternalAssetRoot;
const packageAssetRoot = path.join(
  repoRoot,
  "packages/frames-free/assets/free",
);
const generatedCatalogPath = path.join(
  repoRoot,
  "packages/core/src/approved-free-render-assets.ts",
);

const allowedDevices = new Map([
  ["apple/phone/iphone-17", "black"],
  ["google/phone/pixel-10", "frost"],
  ["samsung/phone/galaxy-s26", "black"],
]);

const manifest = JSON.parse(
  await readFile(
    path.join(internalAssetRoot, "manifests/v1/internal-approved-frames.json"),
    "utf8",
  ),
);
const cache = JSON.parse(
  await readFile(path.join(internalAssetRoot, "devicecore-cache.json"), "utf8"),
);

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function findCachedFile(r2Key) {
  const match = cache.files.find(
    (file) => file.endsWith(`/${r2Key}`) || file === r2Key,
  );

  if (!match) {
    throw new Error(`cache_file_missing:${r2Key}`);
  }

  return path.join(internalAssetRoot, match);
}

function projectedSurface(surface, frame) {
  assert(surface?.source === "model-projection", "surface_must_be_projected");
  assert(
    surface.modelSurface === "displaySurface",
    "surface_must_use_display_surface",
  );

  const radius = Math.round(surface.surfaceBox.width * 0.085);
  const safeInsetX = Math.round(surface.surfaceBox.width * 0.045);
  const safeInsetTop = Math.round(surface.surfaceBox.height * 0.055);
  const safeInsetBottom = Math.round(surface.surfaceBox.height * 0.045);

  return {
    view: "front",
    canvas: surface.canvas,
    surfaceBox: surface.surfaceBox,
    surfacePolygon: surface.surfacePolygon,
    cornerRadii: {
      topLeft: radius,
      topRight: radius,
      bottomRight: radius,
      bottomLeft: radius,
    },
    safeArea: {
      x: surface.surfaceBox.x + safeInsetX,
      y: surface.surfaceBox.y + safeInsetTop,
      width: surface.surfaceBox.width - safeInsetX * 2,
      height: surface.surfaceBox.height - safeInsetTop - safeInsetBottom,
    },
    unsafeAreas: [],
    source: "model-projection",
    projection: {
      modelSurface: "displaySurface",
      cameraProfile: "orthographic-front",
      renderProfile: "free-phone-transparent-v1",
    },
    sourceNotes: `Projected from internal-approved render evidence for ${frame.deviceId} ${frame.colorSlug}. Public release eligibility remains blocked pending rights review.`,
    confidence: 1,
  };
}

assert(manifest.manifestVersion === 1, "unsupported_manifest_version");
assert(Array.isArray(manifest.devices), "manifest_devices_required");

const assets = [];

await rm(packageAssetRoot, { force: true, recursive: true });

for (const device of manifest.devices) {
  const expectedColor = allowedDevices.get(device.deviceId);

  assert(expectedColor, `unexpected_device:${device.deviceId}`);
  assert(Array.isArray(device.frames), `frames_required:${device.deviceId}`);

  const frames = [...device.frames].sort((a, b) =>
    a.view.localeCompare(b.view),
  );

  assert(frames.length === 2, `front_back_required:${device.deviceId}`);

  for (const frame of frames) {
    assert(
      frame.colorSlug === expectedColor,
      `unexpected_color:${frame.r2Key}`,
    );
    assert(
      frame.assetSource === "devicecore-3d-render",
      `render_source_required:${frame.r2Key}`,
    );
    assert(
      frame.releaseEligible === false,
      `public_release_must_stay_blocked:${frame.r2Key}`,
    );
    assert(
      frame.view === "front" || frame.view === "back",
      `unexpected_view:${frame.r2Key}`,
    );
    assert(frame.r2Key.endsWith(".png"), `png_required:${frame.r2Key}`);

    const sourcePath = findCachedFile(frame.r2Key);
    const relativePackagePath = `assets/free/${frame.r2Key}`;
    const destinationPath = path.join(packageAssetRoot, frame.r2Key);

    await mkdir(path.dirname(destinationPath), { recursive: true });
    await copyFile(sourcePath, destinationPath);

    assets.push({
      deviceId: frame.deviceId,
      colorSlug: frame.colorSlug,
      view: frame.view,
      src: `/devicecore/${frame.r2Key}`,
      localPath: relativePackagePath,
      width: frame.width,
      height: frame.height,
      assetSource: "devicecore-3d-render",
      releaseEligible: false,
      ...(frame.view === "front"
        ? { surface: projectedSurface(frame.surface, frame) }
        : {}),
    });
  }
}

const devices = [...allowedDevices.keys()];
const expectedAssetCount = devices.length * 2;

assert(assets.length === expectedAssetCount, "unexpected_asset_count");

const source = `import type { DeviceCoreFrameAsset } from "./types.js";

export const approvedFreeRenderAssetsGeneratedAt = ${JSON.stringify(
  manifest.generatedAt,
)};

export const approvedFreeRenderAssets = ${JSON.stringify(assets, null, 2)} as const satisfies readonly DeviceCoreFrameAsset[];
`;

await writeFile(generatedCatalogPath, source);

console.log(
  JSON.stringify(
    {
      generatedCatalogPath,
      copiedAssetCount: assets.length,
      packageAssetRoot,
    },
    null,
    2,
  ),
);
