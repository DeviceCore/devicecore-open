export type DeviceScreenPlatform =
  | "ios"
  | "android"
  | "one-ui"
  | "pixel-ui"
  | "other";

export type ScreenFlowStep = {
  id: string;
  label: string;
  instruction: string;
};

export type DeviceScreenDefinition = {
  platform: DeviceScreenPlatform;
  version: string;
  screenId: string;
  path: string;
  title: string;
  state: Record<string, string | boolean | number>;
  flow: readonly ScreenFlowStep[];
};

export const iosAboutScreen = {
  platform: "ios",
  version: "26",
  screenId: "ios-settings-about",
  path: "settings.general.about",
  title: "About",
  state: {
    deviceName: "iPhone",
    carrierLock: "No SIM restrictions",
    esimStatus: "Available",
  },
  flow: [
    {
      id: "settings",
      label: "Settings",
      instruction: "Open Settings.",
    },
    {
      id: "general",
      label: "General",
      instruction: "Tap General.",
    },
    {
      id: "about",
      label: "About",
      instruction: "Review Carrier Lock and eSIM status.",
    },
  ],
} as const satisfies DeviceScreenDefinition;

function labelFromKey(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (value) => value.toUpperCase());
}

export function DeviceScreen({
  definition = iosAboutScreen,
}: {
  definition?: DeviceScreenDefinition;
}) {
  return (
    <section
      aria-label={`${definition.platform} ${definition.title}`}
      style={{
        background: "var(--device-screen-background, #f7f7f8)",
        color: "var(--device-screen-foreground, #121214)",
        display: "flex",
        flexDirection: "column",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        height: "100%",
        padding: "12% 6% 8%",
      }}
    >
      <h2 style={{ fontSize: 24, lineHeight: 1.15, margin: 0 }}>
        {definition.title}
      </h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 24,
        }}
      >
        {Object.entries(definition.state).map(([key, value]) => (
          <div
            key={key}
            style={{
              alignItems: "center",
              background: "#ffffff",
              border: "1px solid #e5e5e8",
              borderRadius: 12,
              display: "flex",
              justifyContent: "space-between",
              padding: "12px 14px",
            }}
          >
            <span style={{ color: "#5b5d64", fontSize: 13 }}>
              {labelFromKey(key)}
            </span>
            <strong style={{ fontSize: 13 }}>{String(value)}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
