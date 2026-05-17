export type DeviceCoreManufacturerSlug = "apple" | "google" | "samsung";
export type DeviceCoreDeviceType = "phone";
export type DeviceCoreModelSlug = "iphone-17" | "pixel-10" | "galaxy-s26";
export type DeviceCoreDeviceId =
  `${DeviceCoreManufacturerSlug}/${DeviceCoreDeviceType}/${DeviceCoreModelSlug}`;
export type DeviceCoreView = "front" | "back";

export type DeviceCoreRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type DeviceCorePoint = {
  x: number;
  y: number;
};

export type DeviceCoreInsets = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type DeviceCoreCornerRadii = {
  topLeft: number;
  topRight: number;
  bottomRight: number;
  bottomLeft: number;
};

export type DeviceCoreUnsafeArea = {
  slug: string;
  kind: "dynamic-island" | "notch" | "camera-cutout" | "rounded-corner";
  box: DeviceCoreRect;
};

export type DeviceCoreSurfaceGeometry = {
  view: "front";
  canvas: {
    width: number;
    height: number;
  };
  surfaceBox: DeviceCoreRect;
  surfacePolygon: readonly [
    DeviceCorePoint,
    DeviceCorePoint,
    DeviceCorePoint,
    DeviceCorePoint,
  ];
  cornerRadii: DeviceCoreCornerRadii;
  safeArea: DeviceCoreRect;
  unsafeAreas: readonly DeviceCoreUnsafeArea[];
  source: "model-projection" | "placeholder-contract";
  projection?: {
    modelSurface: "displaySurface";
    cameraProfile: string;
    renderProfile: string;
  };
  sourceNotes?: string;
  confidence: 1;
};

export type DeviceCoreFrameAssetSource =
  | "devicecore-3d-render"
  | "placeholder-contract";

export type DeviceCoreFrameAsset = {
  deviceId: DeviceCoreDeviceId;
  colorSlug: string;
  view: DeviceCoreView;
  src: string;
  localPath: string;
  width: number;
  height: number;
  assetSource: DeviceCoreFrameAssetSource;
  releaseEligible: boolean;
  surface?: DeviceCoreSurfaceGeometry;
};

export type DeviceCoreColor = {
  slug: string;
  name: string;
  hexes: readonly `#${string}`[];
  views: readonly DeviceCoreView[];
};

export type DeviceCoreSpecs = {
  dimensions?: {
    widthMm?: number;
    heightMm?: number;
    depthMm?: number;
  };
  display?: {
    diagonalInches?: number;
    resolution?: {
      widthPx?: number;
      heightPx?: number;
      ppi?: number;
    };
    technology?: string;
    features?: readonly string[];
  };
  weightGrams?: number;
  chip?: string;
  storageOptions?: readonly string[];
  connectivity?: readonly string[];
  battery?: string;
  extensions?: Record<string, unknown>;
};

export type DeviceCoreDevice = {
  id: DeviceCoreDeviceId;
  manufacturerSlug: DeviceCoreManufacturerSlug;
  manufacturerName: string;
  deviceType: DeviceCoreDeviceType;
  modelSlug: DeviceCoreModelSlug;
  modelName: string;
  displayName: string;
  aliases: readonly string[];
  colors: readonly DeviceCoreColor[];
  defaultColorSlug: string;
  specs: DeviceCoreSpecs;
};

export type DeviceCoreFrameManifest = {
  manifestVersion: 1;
  generatedAt: string;
  assetBasePath: string;
  devices: readonly DeviceCoreDevice[];
  assets: readonly DeviceCoreFrameAsset[];
};

export type DeviceCoreDeviceInput =
  | string
  | {
      manufacturer?: string | null;
      deviceType?: string | null;
      model?: string | null;
      id?: string | null;
    };
