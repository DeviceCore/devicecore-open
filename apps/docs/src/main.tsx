import { freeFrameManifest, getAllDevices } from "@devicecore/core";
import { createLocalAssetPath, freeFrames } from "@devicecore/frames-free";
import { DeviceFrame } from "@devicecore/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CodeSnippet } from "@/components/devicecore/code-snippet";
import { ImageZoom } from "@/components/kibo-ui/image-zoom";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./styles.css";

function App() {
  const devices = getAllDevices();
  const localCachePath = createLocalAssetPath("/devicecore");
  const previewAssetUrl = createLocalAssetPath("/");

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 overflow-x-hidden px-5 py-6 md:px-8">
      <header className="flex flex-col gap-4 border-b pb-5 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            DeviceCore Frames
          </h1>
          <p className="max-w-2xl text-muted-foreground text-sm leading-6">
            Install the free package, render a screenshot inside the exact MVP
            frames, and choose hosted CDN URLs or local cache paths.
          </p>
        </div>
        <nav className="flex flex-wrap gap-2" aria-label="Docs sections">
          <Badge variant="secondary">Specs API</Badge>
          <Badge variant="secondary">CDN mode</Badge>
          <Badge variant="outline">Local cache</Badge>
        </nav>
      </header>

      <section className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,1.1fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <h2 className="text-xl font-semibold">Screenshot in frame</h2>
          <p className="text-muted-foreground text-sm leading-6">
            The free package exposes only the exact three-device allowlist.
            Placeholder frames are development-only and cannot be promoted to
            release assets.
          </p>
          <CodeSnippet
            filename="frame-preview.tsx"
            code={`pnpm add @devicecore/core @devicecore/react @devicecore/frames-free

<DeviceFrame
  deviceId="apple/phone/iphone-17"
  color="black"
  src="/screens/home.png"
/>`}
            language="tsx"
          />
        </div>
        <Card>
          <CardContent className="p-5">
            <ImageZoom>
              <DeviceFrame
                deviceId="apple/phone/iphone-17"
                color="black"
                resolveAssetSrc={previewAssetUrl}
                className="mx-auto w-full max-w-[320px] sm:max-w-[360px]"
              >
                <div className="flex h-full flex-col justify-between bg-background p-6 text-foreground">
                  <div>
                    <p className="text-muted-foreground text-xs font-medium">
                      DeviceCore demo
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold">
                      Travel setup
                    </h3>
                  </div>
                  <div className="rounded-md border bg-card p-4 text-sm">
                    eSIM installed and ready
                  </div>
                </div>
              </DeviceFrame>
            </ImageZoom>
          </CardContent>
        </Card>
      </section>

      <Tabs defaultValue="catalog" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="catalog">Catalog</TabsTrigger>
          <TabsTrigger value="delivery">Delivery</TabsTrigger>
        </TabsList>
        <TabsContent
          value="catalog"
          className="m-0 grid min-w-0 gap-4 md:grid-cols-3"
        >
          {devices.map((device) => (
            <Card className="min-w-0" key={device.id}>
              <CardHeader>
                <CardTitle>{device.displayName}</CardTitle>
                <CardDescription>{device.id}</CardDescription>
              </CardHeader>
              <CardContent>
                <CodeSnippet
                  filename={`${device.defaultColorSlug}-frame.ts`}
                  code={`getFrameAsset("${device.id}", {
  color: "${device.defaultColorSlug}",
  view: "front",
});`}
                />
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent
          value="delivery"
          className="m-0 grid min-w-0 gap-4 md:grid-cols-2"
        >
          <Card className="min-w-0">
            <CardHeader>
              <CardTitle>CDN mode</CardTitle>
              <CardDescription>
                Use signed hosted URLs when the account has access.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeSnippet
                filename="manifest-summary.json"
                code={JSON.stringify(
                  {
                    manifestVersion: freeFrameManifest.manifestVersion,
                    assets: freeFrameManifest.assets.length,
                  },
                  null,
                  2,
                )}
                language="json"
              />
            </CardContent>
          </Card>
          <Card className="min-w-0">
            <CardHeader>
              <CardTitle>Local cache mode</CardTitle>
              <CardDescription>
                Resolve assets into a project-owned cache path.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeSnippet
                filename="cached-assets.txt"
                code={freeFrames.slice(0, 2).map(localCachePath).join("\n")}
                language="bash"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Separator />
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
