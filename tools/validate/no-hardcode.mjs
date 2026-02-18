import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const STYLES_DIR = path.join(ROOT, "styles");

const IGNORE = new Set([path.join(STYLES_DIR, "tokens.css")]);

function listCssFiles(dir) {
  const out = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, item.name);
    if (item.isDirectory()) out.push(...listCssFiles(p));
    else if (item.isFile() && p.endsWith(".css")) out.push(p);
  }
  return out;
}

function checkFile(filePath) {
  if (IGNORE.has(filePath)) return [];

  const text = fs.readFileSync(filePath, "utf-8");
  const issues = [];

  // 1) HEX цвета (любой #...)
  const hex = /#([0-9a-fA-F]{3,8})\b/g;
  if (hex.test(text)) issues.push("Found HEX color (#...)");

  // 2) border-radius: число+единица (вместо var(--radius-...))
  const br = /border-radius\s*:\s*\d+(\.\d+)?(px|rem|em)\b/gi;
  if (br.test(text)) issues.push("Found hardcoded border-radius");

  return issues;
}

const files = fs.existsSync(STYLES_DIR) ? listCssFiles(STYLES_DIR) : [];
const errors = [];

for (const f of files) {
  const issues = checkFile(f);
  if (issues.length) errors.push({ file: path.relative(ROOT, f), issues });
}

if (errors.length) {
  console.error("HARD-CODE CHECK FAILED:");
  for (const e of errors) {
    console.error(`- ${e.file}: ${e.issues.join(", ")}`);
  }
  process.exit(1);
}

console.log("Hardcode check OK");