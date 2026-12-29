const webc = require("@11ty/eleventy-plugin-webc");
module.exports = function (c) {
  c.addPlugin(webc);
  c.addTemplateFormats("webc");
  c.addFilter("keys", function (x) { return `${x.title}:${Object.keys(x).includes("title")}`; });
  c.addFilter("ctx", function () { const e = this.ctx || (this.context && this.context.environments) || {}; return `${e.title}:${Object.keys(e).includes("title")}`; });
  return { dir: { input: "src" } };
};
