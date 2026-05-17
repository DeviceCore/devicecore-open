import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  freeFrameManifest,
  getAllDevices,
  getDevice,
  getFrameAsset,
  getFrameSurface,
  isReleaseEligibleFrameAsset,
} from "@devicecore/core";

describe("free MVP catalog", () => {
  it("publishes exactly the three allowed base devices", () => {
    expect(getAllDevices().map((device) => device.id)).toEqual([
      "apple/phone/iphone-17",
      "google/phone/pixel-10",
      "samsung/phone/galaxy-s26",
    ]);
  });

  it("publishes only the selected free color for each device", () => {
    expect(
      getDevice("apple/phone/iphone-17")?.colors.map((color) => color.slug),
    ).toEqual(["black"]);
    expect(
      getDevice("google/phone/pixel-10")?.colors.map((color) => color.slug),
    ).toEqual(["frost"]);
    expect(
      getDevice("samsung/phone/galaxy-s26")?.colors.map((color) => color.slug),
    ).toEqual(["black"]);
  });

  it("does not resolve unavailable pro plus ultra or fold variants", () => {
    expect(getDevice("apple/phone/iphone-17-pro")).toBeUndefined();
    expect(getDevice("google/phone/pixel-10-pro")).toBeUndefined();
    expect(getDevice("google/phone/pixel-10-pro-fold")).toBeUndefined();
    expect(getDevice("samsung/phone/galaxy-s26-plus")).toBeUndefined();
    expect(getDevice("samsung/phone/galaxy-s26-ultra")).toBeUndefined();
  });

  it("resolves front and back 3D-rendered frame assets for every free device", () => {
    for (const device of getAllDevices()) {
      expect(
        getFrameAsset(device.id, {
          color: device.defaultColorSlug,
          view: "front",
        }),
      ).toMatchObject({
        assetSource: "devicecore-3d-render",
        deviceId: device.id,
        localPath: expect.stringContaining("/front.png"),
        view: "front",
        releaseEligible: false,
      });
      expect(
        getFrameAsset(device.id, {
          color: device.defaultColorSlug,
          view: "back",
        }),
      ).toMatchObject({
        assetSource: "devicecore-3d-render",
        deviceId: device.id,
        localPath: expect.stringContaining("/back.png"),
        view: "back",
        releaseEligible: false,
      });
    }
  });

  it("stores front placement from model-projected display geometry", () => {
    const surface = getFrameSurface("apple/phone/iphone-17", "front", "black");
    expect(surface?.source).toBe("model-projection");
    expect(surface?.projection).toMatchObject({
      modelSurface: "displaySurface",
      renderProfile: "free-phone-transparent-v1",
    });
    expect(surface?.sourceNotes).toContain("internal-approved render evidence");
  });

  it("does not mark internally approved renders as public release assets", () => {
    expect(
      freeFrameManifest.assets.every(
        (asset) =>
          asset.assetSource === "devicecore-3d-render" &&
          !asset.releaseEligible &&
          !isReleaseEligibleFrameAsset(asset),
      ),
    ).toBe(true);
  });

  it("ships copied PNG assets from the reviewed render pipeline", () => {
    for (const asset of freeFrameManifest.assets) {
      const bytes = readFileSync(`packages/frames-free/${asset.localPath}`);

      expect(asset.localPath).toContain(".png");
      expect(bytes.subarray(1, 4).toString("utf8")).toBe("PNG");
    }
  });
});
