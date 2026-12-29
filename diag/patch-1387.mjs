import fs from "node:fs";
const f = "src/site/_data/helpers.js";
const s = fs.readFileSync(f, "utf8");
const out = s.replace(
  "let filteredItems = collection.filter(x => x.url !== item.url);",
  "let filteredItems = collection.filter(x => x.url !== item.url); const __in = filteredItems.map(x => x.url).join(',');",
).replace(
  "return filteredItems;\n  },",
  "require('fs').writeSync(2, 'DIAG ' + item.url + ' n=' + __in.split(',').length + ' list=' + require('crypto').createHash('md5').update(__in).digest('hex').slice(0, 8) + ' got=' + filteredItems.map(x => x.url).join(',') + '\\n');\n    return filteredItems;\n  },",
);
if (out === s) throw new Error("not patched");
fs.writeFileSync(f, out);
