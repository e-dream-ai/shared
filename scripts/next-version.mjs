import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { name, version } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);
const [major, minor, patch] = version.split(".").map(Number);

const published = [
  JSON.parse(
    execFileSync("npm", ["view", name, "versions", "--json"], {
      encoding: "utf8",
    }),
  ),
].flat();

const publishedPatches = published
  .map((candidate) => /^(\d+)\.(\d+)\.(\d+)$/.exec(candidate))
  .filter((match) => match && +match[1] === major && +match[2] === minor)
  .map((match) => +match[3]);

const nextPatch =
  publishedPatches.length > 0
    ? Math.max(...publishedPatches, patch - 1) + 1
    : patch;

console.log(`${major}.${minor}.${nextPatch}`);
