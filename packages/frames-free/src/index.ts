import {
  freeFrameManifest,
  getFrameAsset,
  getFrameSurface,
} from "@devicecore/core";

export const frameManifest = freeFrameManifest;
export const freeFrames = freeFrameManifest.assets;

export { getFrameAsset, getFrameSurface };

export function createLocalAssetPath(assetBasePath = "/devicecore") {
  return (asset: { localPath: string }) =>
    `${assetBasePath.replace(/\/$/, "")}/${asset.localPath.replace(/^assets\/free\//, "")}`;
}

export function getPackageAssetPath(asset: { localPath: string }) {
  return asset.localPath;
}
