const h = require("./src/_data/h.js");
module.exports = (c) => {
  c.addFilter("hide", (v) => h.hide(v));
  c.addFilter("get", () => h.get());
  c.addFilter("sym", (x) => String(x[Symbol.for("s")]));
  return { dir: { input: "src", output: "_site" } };
};
