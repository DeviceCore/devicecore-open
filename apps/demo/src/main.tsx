import { getAllDevices } from "@devicecore/core";
import { createLocalAssetPath } from "@devicecore/frames-free";
import { DeviceFrame } from "@devicecore/react";
import { StrictMode, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ImageZoom } from "@/components/kibo-ui/image-zoom";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./styles.css";

const devices = getAllDevices();
const demoAssetUrl = createLocalAssetPath("/");

function App() {
  const [deviceId, setDeviceId] = useState(devices[0]?.id ?? "");
  const [view, setView] = useState<"front" | "back">("front");
  const device = useMemo(
    () => devices.find((candidate) => candidate.id === deviceId) ?? devices[0],
    [deviceId],
  );

  return (
    <main className="grid min-h-screen gap-6 px-5 py-5 lg:grid-cols-[320px_minmax(0,1fr)]">
      <Card className="h-fit">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Frame preview</CardTitle>
              <p className="mt-2 text-muted-foreground text-sm leading-6">
                Test the free DeviceCore frame API with the exact MVP catalog.
              </p>
            </div>
            <Badge variant="outline">Free</Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Device
            <Select value={deviceId} onValueChange={setDeviceId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a device" />
              </SelectTrigger>
              <SelectContent>
                {devices.map((candidate) => (
                  <SelectItem key={candidate.id} value={candidate.id}>
                    {candidate.displayName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">View</span>
            <ToggleGroup
              className="grid grid-cols-2"
              onValueChange={(nextView) => {
                if (nextView === "front" || nextView === "back") {
                  setView(nextView);
                }
              }}
              type="single"
              value={view}
            >
              <ToggleGroupItem value="front">Front</ToggleGroupItem>
              <ToggleGroupItem value="back">Back</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex min-h-[calc(100vh-2.5rem)] items-center justify-center p-5">
          <ImageZoom>
            <DeviceFrame
              deviceId={device?.id ?? ""}
              {...(device?.defaultColorSlug
                ? { color: device.defaultColorSlug }
                : {})}
              view={view}
              resolveAssetSrc={demoAssetUrl}
              className="w-full max-w-[360px]"
            >
              <div className="flex h-full flex-col justify-between bg-background p-6">
                <div>
                  <p className="text-muted-foreground text-xs font-medium">
                    Preview content
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    {device?.displayName}
                  </h2>
                </div>
                <div className="rounded-md border bg-card p-4 text-sm">
                  Screenshot content remains visible behind the transparent
                  frame.
                </div>
              </div>
            </DeviceFrame>
          </ImageZoom>
        </CardContent>
      </Card>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TooltipProvider>
      <App />
    </TooltipProvider>
  </StrictMode>,
);
