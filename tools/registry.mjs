import fs from "fs";
import path from "path";

const COMPONENTS_DIR = path.resolve("components");
const OUTPUT_FILE = path.resolve("components/registry.json");

function getComponents() {
  const entries = fs.readdirSync(COMPONENTS_DIR, { withFileTypes: true });

  return entries
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .sort();
}

function buildRegistry() {
  const components = getComponents();

  fs.writeFileSync(
    OUTPUT_FILE,
    JSON.stringify(components, null, 2),
    "utf8"
  );

  console.log("Registry updated:");
  console.log(components);
}

buildRegistry();