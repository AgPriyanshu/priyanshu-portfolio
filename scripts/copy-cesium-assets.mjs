import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

// Cesium loads Workers, Assets and Widget CSS at runtime by URL, so they have to
// sit under public/. Generated at build time and gitignored to keep ~7MB of
// vendor binaries out of the repo.
const SOURCE = path.resolve("node_modules/cesium/Build/Cesium");
const TARGET = path.resolve("public/cesium");
const DIRS = ["Workers", "Assets", "Widgets", "ThirdParty"];

async function main() {
  if (!existsSync(SOURCE)) {
    console.error("Cesium build output not found. Run pnpm install first.");
    process.exit(1);
  }

  await rm(TARGET, { recursive: true, force: true });
  await mkdir(TARGET, { recursive: true });

  for (const dir of DIRS) {
    await cp(path.join(SOURCE, dir), path.join(TARGET, dir), { recursive: true });
  }

  console.log(`Copied Cesium runtime assets to ${TARGET}`);
}

main();
