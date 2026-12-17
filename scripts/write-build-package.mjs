import { readFileSync, writeFileSync } from "node:fs";
import process from "node:process";

// Writes the package.json of a build branch: what an app needs to install the
// compiled files, without scripts or devDependencies, so pnpm has nothing to run.
const [commit, target] = process.argv.slice(2);

if (!/^[0-9a-f]{40}$/.test(commit ?? "") || !target) {
  console.error("Usage: write-build-package.mjs <commit> <target file>");
  process.exit(1);
}

const source = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);
const fields = [
  "name",
  "version",
  "description",
  "license",
  "repository",
  "homepage",
  "bugs",
  "type",
  "exports",
  "sideEffects",
  "peerDependencies",
  "peerDependenciesMeta",
  "dependencies",
];
const built = Object.fromEntries(fields.map((field) => [field, source[field]]));
built.version = `${source.version}-build.g${commit.slice(0, 10)}`;

writeFileSync(target, `${JSON.stringify(built, null, 2)}\n`);
