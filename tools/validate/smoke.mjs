import fs from "fs";
import path from "path";

function fail(message) {
  console.error(`SMOKE ❌ ${message}`);
  process.exit(1);
}

function ok(message) {
  console.log(`SMOKE ✓ ${message}`);
}

const root = process.cwd();

// --- 1. index.html must exist
const indexPath = path.join(root, "index.html");
if (!fs.existsSync(indexPath)) {
  fail("index.html not found in project root");
}
ok("index.html exists");

// --- 2. styles/tokens.css must exist
const tokensCssPath = path.join(root, "styles", "tokens.css");
if (!fs.existsSync(tokensCssPath)) {
  fail("styles/tokens.css not found (run tokens:build)");
}
ok("tokens.css exists");

// --- 3. patterns directory must exist
const patternsDir = path.join(root, "patterns");
if (!fs.existsSync(patternsDir)) {
  fail("patterns directory not found");
}
ok("patterns directory exists");

// --- 4. patterns must contain at least one .html file
const patternFiles = fs
  .readdirSync(patternsDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .flatMap(dir => {
    const dirPath = path.join(patternsDir, dir.name);
    return fs
      .readdirSync(dirPath)
      .filter(f => f.endsWith(".html"));
  });

if (patternFiles.length === 0) {
  fail("no pattern .html files found inside patterns/");
}
ok("pattern HTML files detected");

// --- 5. preview.html should exist (optional but recommended)
const previewPath = path.join(root, "docs", "preview.html");
if (!fs.existsSync(previewPath)) {
  console.warn("SMOKE ⚠️ preview.html not found (optional)");
} else {
  ok("preview.html exists");
}

console.log("SMOKE ✓ Catalog structure validated.");