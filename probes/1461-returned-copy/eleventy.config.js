const h = require("./src/_data/h.js");
module.exports = (c) => {
  c.addFilter("hide", (v) => h.hide(v));
  c.addFilter("get", () => h.get());
  return { dir: { input: "src", output: "_site" } };
};
