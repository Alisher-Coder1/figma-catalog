import fs from "fs";

const raw = fs.readFileSync("tokens/tokens.json", "utf-8");
const tokens = JSON.parse(raw);

let css = ":root {\n";

function formatTokenValue(varName, node) {
  const v = node?.$value;

  // space-*, radius-* -> px (если число)
  if ((varName.startsWith("space-") || varName.startsWith("radius-")) && typeof v === "number") {
    return `${v}px`;
  }

  // остальное как есть (строки, цвета, и т.д.)
  return String(v);
}

function walk(node, path = []) {
  if (!node || typeof node !== "object") return;

  // token-узел
  if (Object.prototype.hasOwnProperty.call(node, "$value")) {
    const varName = path.join("-");
    css += `  --${varName}: ${formatTokenValue(varName, node)};\n`;
    return;
  }

  // контейнер
  for (const key of Object.keys(node)) {
    walk(node[key], [...path, key]);
  }
}

walk(tokens);
css += "}\n";

fs.mkdirSync("styles", { recursive: true });
fs.writeFileSync("styles/tokens.css", css);
console.log("Done styles/tokens.css generated.");