import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function* walk(dir: string): Generator<string> {
  for (const entry of readdirSync(dir)) {
    if (["node_modules", "dist", ".git"].includes(entry)) {
      continue;
    }
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      yield* walk(path);
    } else if (/\.(md|ts|tsx|json)$/.test(entry) && entry !== "AGENTS.md") {
      yield path;
    }
  }
}

describe("public branding", () => {
  it("does not expose legacy public names", () => {
    const legacyTerms = [
      "Device" + "Shells",
      "@ro" + "amar/" + "device-" + "shells",
      "device-" + "shells",
    ];
    const failures = [...walk(process.cwd())].filter((file) => {
      const text = readFileSync(file, "utf8");

      return legacyTerms.some((term) => text.includes(term));
    });
    expect(failures).toEqual([]);
  });
});
