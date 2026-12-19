import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  unlinkSync,
} from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "dist");
const outputAssets = resolve(output, "assets");
const rootAssets = resolve(root, "assets");
const rootIndex = resolve(root, "index.html");

mkdirSync(rootAssets, { recursive: true });

if (existsSync(rootIndex)) {
  const previousIndex = readFileSync(rootIndex, "utf8");
  for (const [, filename] of previousIndex.matchAll(/assets\/(index-[\w-]+\.(?:js|css))/g)) {
    unlinkSync(resolve(rootAssets, filename));
  }
}

copyFileSync(resolve(output, "index.html"), rootIndex);

for (const filename of readdirSync(outputAssets)) {
  copyFileSync(resolve(outputAssets, filename), resolve(rootAssets, filename));
}
