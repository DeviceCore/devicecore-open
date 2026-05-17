import { DeviceFrame } from "@devicecore/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

describe("DeviceFrame React layering", () => {
  it("renders screenshot content above 3D-rendered frames while clipping it to the display surface", () => {
    const html = renderToStaticMarkup(
      <DeviceFrame deviceId="apple/phone/iphone-17" color="black">
        <img alt="App screenshot" src="/screen.png" />
      </DeviceFrame>,
    );

    expect(html.indexOf("App screenshot")).toBeGreaterThan(-1);
    expect(html).toContain("overflow:hidden");
    expect(html).toContain("z-index:3");
    expect(html).toContain("z-index:2");
  });

  it("allows docs and local-cache demos to resolve package-owned frame assets", () => {
    const html = renderToStaticMarkup(
      <DeviceFrame
        deviceId="apple/phone/iphone-17"
        color="black"
        resolveAssetSrc={(asset) =>
          `/${asset.localPath.replace(/^assets\/free\//, "")}`
        }
      >
        <span>Visible screenshot layer</span>
      </DeviceFrame>,
    );

    expect(html).toContain(
      'src="/frames/v1/apple/phone/iphone-17/black/front.png"',
    );
    expect(html).toContain("Visible screenshot layer");
  });

  it("renders fallback for unavailable variants", () => {
    expect(
      renderToStaticMarkup(
        <DeviceFrame
          deviceId="apple/phone/iphone-17-pro"
          fallback={<span>Unavailable</span>}
        />,
      ),
    ).toContain("Unavailable");
  });
});
