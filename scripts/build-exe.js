import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const rootDir = path.resolve(import.meta.dirname, "..");
const distDir = path.join(rootDir, "dist");
const bundlePath = path.join(distDir, "careerforge.cjs");
const seaConfigPath = path.join(distDir, "sea-config.json");
const seaBlobPath = path.join(distDir, "sea-prep.blob");
const exePath = path.join(distDir, process.platform === "win32" ? "careerforge.exe" : "careerforge");

fs.mkdirSync(distDir, { recursive: true });

console.log("1/4 Bundling CareerForge CLI with esbuild...");
const esbuildCli = path.join(rootDir, "node_modules", "esbuild", "bin", "esbuild");

execFileSync(
  process.execPath,
  [
    esbuildCli,
    path.join(rootDir, "index.js"),
    "--bundle",
    "--platform=node",
    "--target=node24",
    "--format=cjs",
    "--banner:js=const __importMetaUrl = require('node:url').pathToFileURL(__filename).href;",
    "--define:import.meta.url=__importMetaUrl",
    `--outfile=${bundlePath}`
  ],
  { cwd: rootDir, stdio: "inherit" }
);

console.log("2/4 Generating Node Single Executable Application (SEA) blob...");
const seaConfig = {
  main: bundlePath,
  output: seaBlobPath,
  disableExperimentalSEAWarning: true,
  assets: {
    "ansi-shadow.flf": path.join(rootDir, "node_modules", "figlet", "fonts", "ANSI Shadow.flf")
  }
};
fs.writeFileSync(seaConfigPath, JSON.stringify(seaConfig, null, 2), "utf-8");

execFileSync(process.execPath, ["--experimental-sea-config", seaConfigPath], {
  cwd: rootDir,
  stdio: "inherit"
});

console.log("3/4 Copying Node runtime and injecting application blob...");
fs.copyFileSync(process.execPath, exePath);

const postjectCli = path.join(rootDir, "node_modules", "postject", "dist", "cli.js");

execFileSync(
  process.execPath,
  [
    postjectCli,
    exePath,
    "NODE_SEA_BLOB",
    seaBlobPath,
    "--sentinel-fuse",
    "NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2",
    "--overwrite"
  ],
  { cwd: rootDir, stdio: "inherit" }
);

console.log("4/4 Cleaning up temporary build artifacts...");
fs.rmSync(bundlePath, { force: true });
fs.rmSync(seaConfigPath, { force: true });
fs.rmSync(seaBlobPath, { force: true });

const sizeMb = (fs.statSync(exePath).size / (1024 * 1024)).toFixed(1);
console.log(`\n✅ Standalone executable built: ${exePath} (${sizeMb} MB)`);
