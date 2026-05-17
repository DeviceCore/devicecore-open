import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const legacyBrand = "Device" + "Shells";
const legacyPackage = "@ro" + "amar/" + "device-" + "shells";
const legacySlug = "device-" + "shells";
const bannedPublicTerms = [legacyBrand, legacyPackage, legacySlug];
const allowedLegacyFiles = new Set(["AGENTS.md"]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git"].includes(entry.name)) {
      continue;
    }
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walk(path);
    } else if (/\.(md|ts|tsx|json|mjs|yml|yaml)$/.test(entry.name)) {
      yield path;
    }
  }
}

const failures = [];
for await (const file of walk(process.cwd())) {
  if (allowedLegacyFiles.has(file.split("/").at(-1) ?? "")) {
    continue;
  }
  const text = await readFile(file, "utf8");
  for (const term of bannedPublicTerms) {
    if (text.includes(term)) {
      failures.push(`${file}: contains legacy public naming`);
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
