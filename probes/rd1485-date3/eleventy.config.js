const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("shown", () => [nums.d, nums.l && nums.l[0], nums.o && nums.o.d].filter(Boolean)[0].getUTCFullYear());
  return { dir: { input: "src" } };
};
