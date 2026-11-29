// Перекраска клона happ.promo из янтарной темы в салатово-зелёную.
// Запуск: node scripts/retheme-happ.mjs
import fs from "node:fs";

const MAP = {
  "#1f1a2c": "#1a2c20",
  "#282238": "#223828",
  "#f4f0fb": "#f0fbf4",
  "#d9d2e8": "#d2e8d9",
  "#a49cb8": "#9cb8a4",
  "#191424": "#142418",
  "#0d0a14": "#0a140d",
  "#17121f": "#121f17",
  "#1a1206": "#1a2e05",
  "#ffb547": "#a3e635",
  "#ffd58a": "#d9f99d",
  "#b8a6ff": "#86efac",
  "#130f1c": "#0f1a12",
  "#2a2140": "#1d4022",
  "#1d1729": "#17291d",
  "#6b5cff": "#65a30d",
};

const files = [
  "src/components/sites/happ-promo/site.css",
  "src/components/sites/happ-promo/KeyBuddy.tsx",
  "src/app/layout.tsx",
  "public/sites/happ-promo/favicon.svg",
];

for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  for (const [from, to] of Object.entries(MAP)) {
    s = s.split(from).join(to);
  }
  fs.writeFileSync(f, s);
  console.log("rethemed:", f);
}
