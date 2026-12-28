"use strict";
let kept;
module.exports = (c) => {
  c.addFilter("year", function (name) { if (kept) kept.setUTCFullYear(1990); kept = this.page[name]; return kept.getUTCFullYear(); });
  return { dir: { input: "src" } };
};
