import type { DeviceCoreDevice, DeviceCoreFrameManifest } from "./types.js";
import {
  approvedFreeRenderAssets,
  approvedFreeRenderAssetsGeneratedAt,
} from "./approved-free-render-assets.js";

const generatedAt = approvedFreeRenderAssetsGeneratedAt;
const assetBasePath = "/devicecore/frames/v1";

export const freeDevices = [
  {
    id: "apple/phone/iphone-17",
    manufacturerSlug: "apple",
    manufacturerName: "Apple",
    deviceType: "phone",
    modelSlug: "iphone-17",
    modelName: "iPhone 17",
    displayName: "iPhone 17",
    aliases: ["iphone 17", "apple iphone 17"],
    defaultColorSlug: "black",
    colors: [
      {
        slug: "black",
        name: "Black",
        hexes: ["#0B0B0D"],
        views: ["front", "back"],
      },
    ],
    specs: {
      dimensions: { widthMm: 71.5, heightMm: 149.6, depthMm: 7.95 },
      display: {
        diagonalInches: 6.3,
        resolution: { widthPx: 1206, heightPx: 2622, ppi: 460 },
        technology: "Super Retina XDR OLED",
        features: ["Dynamic Island", "ProMotion"],
      },
      weightGrams: 177,
      chip: "A19",
      storageOptions: ["256GB", "512GB"],
      battery: "Up to 30 hours video playback",
    },
  },
  {
    id: "google/phone/pixel-10",
    manufacturerSlug: "google",
    manufacturerName: "Google",
    deviceType: "phone",
    modelSlug: "pixel-10",
    modelName: "Pixel 10",
    displayName: "Pixel 10",
    aliases: ["pixel 10", "google pixel 10"],
    defaultColorSlug: "frost",
    colors: [
      {
        slug: "frost",
        name: "Frost",
        hexes: ["#EEF4F2"],
        views: ["front", "back"],
      },
    ],
    specs: {
      dimensions: { widthMm: 72, heightMm: 152.8, depthMm: 8.6 },
      display: {
        diagonalInches: 6.3,
        resolution: { widthPx: 1080, heightPx: 2424, ppi: 422 },
        technology: "Actua OLED",
        features: ["Smooth Display"],
      },
      weightGrams: 204,
      chip: "Google Tensor G5",
      storageOptions: ["128GB", "256GB"],
      battery: "24+ hour battery",
    },
  },
  {
    id: "samsung/phone/galaxy-s26",
    manufacturerSlug: "samsung",
    manufacturerName: "Samsung",
    deviceType: "phone",
    modelSlug: "galaxy-s26",
    modelName: "Galaxy S26",
    displayName: "Galaxy S26",
    aliases: ["galaxy s26", "samsung galaxy s26"],
    defaultColorSlug: "black",
    colors: [
      {
        slug: "black",
        name: "Black",
        hexes: ["#1C1C1C"],
        views: ["front", "back"],
      },
    ],
    specs: {
      dimensions: { widthMm: 71.7, heightMm: 149.6, depthMm: 7.2 },
      display: {
        diagonalInches: 6.3,
        technology: "Dynamic AMOLED 2X",
        features: ["FHD+", "120Hz adaptive refresh rate"],
      },
      weightGrams: 167,
      chip: "Snapdragon 8 Elite Gen 5 for Galaxy",
      storageOptions: ["256GB", "512GB"],
      battery: "4,300 mAh",
    },
  },
] as const satisfies readonly DeviceCoreDevice[];

export const freeFrameAssets = approvedFreeRenderAssets;

export const freeFrameManifest = {
  manifestVersion: 1,
  generatedAt,
  assetBasePath,
  devices: freeDevices,
  assets: freeFrameAssets,
} as const satisfies DeviceCoreFrameManifest;
