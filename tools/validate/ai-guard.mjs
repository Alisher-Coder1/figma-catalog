import fs from "fs";
import path from "path";

function readFilesRecursive(dir, predicate) {
  const out = [];
  if (!fs.existsSync(dir)) return out;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...readFilesRecursive(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}

function fail(msg) {
  console.error(msg);
  return true;
}

function validateAIExamples() {
  const root = process.cwd();
  const examplesDir = path.join(root, "ai", "examples");

  const files = readFilesRecursive(examplesDir, (f) => f.endsWith(".md"));

  // If no examples yet, do not fail hard — but warn.
  if (files.length === 0) {
    console.log("AI Guard ⚠️ No ai/examples/*.md found (skip).");
    return;
  }

  let hasError = false;

  for (const file of files) {
    const content = fs.readFileSync(file, "utf-8");

    // ===== Required sections =====
    if (!content.includes("## HTML")) {
      hasError = fail(`AI Guard ✗ Missing section "## HTML" in: ${file}`) || hasError;
    }
    if (!content.includes("## Notes")) {
      hasError = fail(`AI Guard ✗ Missing section "## Notes" in: ${file}`) || hasError;
    }
    if (!content.includes("## Validation")) {
      hasError = fail(`AI Guard ✗ Missing section "## Validation" in: ${file}`) || hasError;
    }

    // ===== Required validation bullets (roadmap DOD) =====
    if (!content.includes("No hardcoded values")) {
      hasError = fail(`AI Guard ✗ Missing "No hardcoded values" note in: ${file}`) || hasError;
    }
    if (!content.includes("Only tokens used")) {
      hasError = fail(`AI Guard ✗ Missing "Only tokens used" note in: ${file}`) || hasError;
    }
    if (!content.includes("Existing components not modified")) {
      hasError =
        fail(`AI Guard ✗ Missing "Existing components not modified" note in: ${file}`) || hasError;
    }

    // ===== Forbidden patterns =====
    if (content.includes('style="') || content.includes("style='")) {
      hasError = fail(`AI Guard ✗ Inline styles are forbidden (style="...") in: ${file}`) || hasError;
    }

    // px is considered hardcode; we disallow in AI examples explicitly
    if (/\b\d+px\b/i.test(content)) {
      hasError = fail(`AI Guard ✗ Hardcoded "px" is forbidden in AI examples: ${file}`) || hasError;
    }

    // ===== Minimal sanity: example should have at least one class usage =====
    if (!/class\s*=\s*["'][^"']+["']/.test(content)) {
      hasError = fail(`AI Guard ✗ Example has no class="..." usage in: ${file}`) || hasError;
    }
  }

  if (hasError) process.exit(1);
  console.log("AI Guard ✓ examples validated.");
}

validateAIExamples();