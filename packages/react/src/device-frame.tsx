import {
  getFrameAsset,
  rectToPercent,
  resolveDevice,
  type DeviceCoreFrameAsset,
  type DeviceCoreDeviceId,
  type DeviceCoreView,
} from "@devicecore/core";
import type { CSSProperties, ImgHTMLAttributes, ReactNode } from "react";

export type DeviceFrameProps = {
  deviceId: DeviceCoreDeviceId | string;
  color?: string;
  view?: DeviceCoreView;
  src?: string;
  alt?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  frameClassName?: string;
  frameStyle?: CSSProperties;
  contentClassName?: string;
  contentStyle?: CSSProperties;
  resolveAssetSrc?: (asset: DeviceCoreFrameAsset) => string;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"];
  fallback?: ReactNode;
};

export function DeviceFrame({
  deviceId,
  color,
  view = "front",
  src,
  alt,
  children,
  className,
  style,
  frameClassName,
  frameStyle,
  contentClassName,
  contentStyle,
  resolveAssetSrc,
  loading,
  decoding,
  fallback = null,
}: DeviceFrameProps) {
  const device = resolveDevice(deviceId);
  const asset = device
    ? getFrameAsset(device.id, color === undefined ? { view } : { color, view })
    : undefined;

  if (!device || !asset) {
    return fallback;
  }

  const canvas = { width: asset.width, height: asset.height };
  const surface = asset.surface;
  const contentStyleFromSurface = surface
    ? rectToPercent(surface.surfaceBox, canvas)
    : undefined;
  const shouldRenderContent = Boolean(
    view === "front" &&
    contentStyleFromSurface &&
    (children !== undefined || src),
  );
  const borderRadius = surface
    ? `${(surface.cornerRadii.topLeft / surface.surfaceBox.width) * 100}% / ${(surface.cornerRadii.topLeft / surface.surfaceBox.height) * 100}%`
    : undefined;
  const frameSrc = resolveAssetSrc ? resolveAssetSrc(asset) : asset.src;
  const contentZIndex = asset.assetSource === "devicecore-3d-render" ? 3 : 1;

  return (
    <div
      className={className}
      style={{
        aspectRatio: `${asset.width} / ${asset.height}`,
        display: "block",
        lineHeight: 0,
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      {shouldRenderContent ? (
        <div
          className={contentClassName}
          style={{
            ...contentStyleFromSurface,
            borderRadius,
            boxSizing: "border-box",
            lineHeight: "normal",
            overflow: "hidden",
            position: "absolute",
            zIndex: contentZIndex,
            ...contentStyle,
          }}
        >
          {children ??
            (src ? (
              <img
                alt=""
                decoding={decoding}
                loading={loading}
                src={src}
                style={{
                  display: "block",
                  height: "100%",
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            ) : null)}
        </div>
      ) : null}
      <img
        alt={
          alt ??
          `${device.manufacturerName} ${device.displayName} ${asset.view}`
        }
        className={frameClassName}
        decoding={decoding}
        loading={loading}
        src={frameSrc}
        style={{
          display: "block",
          height: "100%",
          pointerEvents: "none",
          position: "relative",
          width: "100%",
          zIndex: 2,
          ...frameStyle,
        }}
      />
    </div>
  );
}

export const DeviceFrameShell = DeviceFrame;

export function DeviceFrameContent({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
