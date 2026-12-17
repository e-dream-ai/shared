import { readFileSync } from "node:fs";
import process from "node:process";

// The apps must use exactly the versions this library is tested with, so every
// peer is an exact version and devDependencies installs that same version.
const { peerDependencies, devDependencies } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);

const problems = Object.entries(peerDependencies).flatMap(([name, version]) => {
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    return [`${name}: the peer version "${version}" is not exact`];
  }
  return devDependencies[name] === version
    ? []
    : [`${name}: peer ${version}, devDependency ${devDependencies[name]}`];
});

if (problems.length > 0) {
  console.error(`Peer dependencies need fixing:\n${problems.join("\n")}`);
  process.exit(1);
}
