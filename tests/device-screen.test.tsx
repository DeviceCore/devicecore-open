import { DeviceFrame, DeviceScreen, iosAboutScreen } from "@devicecore/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

describe("DeviceCore Screens", () => {
  it("keeps screens data driven and separate from frame assets", () => {
    expect(iosAboutScreen.path).toBe("settings.general.about");
    expect(iosAboutScreen.flow.map((step) => step.id)).toEqual([
      "settings",
      "general",
      "about",
    ]);
  });

  it("renders an iOS support flow inside the iPhone 17 front frame", () => {
    const html = renderToStaticMarkup(
      <DeviceFrame deviceId="apple/phone/iphone-17" color="black">
        <DeviceScreen />
      </DeviceFrame>,
    );

    expect(html).toContain("Carrier Lock");
    expect(html).toContain("iphone-17/black/front.png");
  });
});
