import fs from "node:fs";

const h = fs.readFileSync("docs/research/happ-promo/source.html", "utf8");
fs.writeFileSync(
  "docs/research/happ-promo/source-pretty.html",
  h.replace(/></g, ">\n<"),
);

const urls = [...h.matchAll(/(?:href|src)="(\/_astro\/[^"]+)"/g)].map(
  (m) => m[1],
);
console.log([...new Set(urls)].join("\n"));
console.log("--- length:", h.length);

const ld = h.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
);
if (ld) {
  fs.writeFileSync(
    "src/components/sites/happ-promo/structured-data.json",
    JSON.stringify(JSON.parse(ld[1]), null, 2) + "\n",
  );
  console.log("ld+json saved");
}
