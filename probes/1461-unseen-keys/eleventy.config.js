const h = require("./src/_data/h.js");
module.exports = (c) => {
  c.addFilter("mark", (v) => h.mark(v));
  c.addFilter("hide", (v) => h.hide(v));
  return { dir: { input: "src", output: "_site" } };
};
