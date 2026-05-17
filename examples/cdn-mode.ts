import { getFrameAsset } from "@devicecore/core";

const front = getFrameAsset("google/phone/pixel-10", {
  color: "frost",
  view: "front",
});

export const cdnUrl = front?.src;
