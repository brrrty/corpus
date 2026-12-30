const h = require("./src/_data/h.js");
module.exports = (c) => {
  c.addFilter("mark", (v) => h.mark(v));
  c.addFilter("sym", (x) => String(x[Symbol.for("s")]));
  c.addFilter("src", (x) => (x.meta ? x.meta.src : "none"));
  c.addFilter("syms", (x) => Object.getOwnPropertySymbols(x).length);
  c.addShortcode("ssym", (x) => String(x[Symbol.for("s")]));
  return { dir: { input: "src", output: "_site" } };
};
