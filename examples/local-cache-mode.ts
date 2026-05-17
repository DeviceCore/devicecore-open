import { createLocalAssetPath, freeFrames } from "@devicecore/frames-free";

const toLocalPath = createLocalAssetPath("/devicecore");

export const cachedFramePaths = freeFrames.map(toLocalPath);
