const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  c.on("eleventy.before", async () => {
  const o = TemplateContent.prototype._renderFunction;
  TemplateContent.prototype._renderFunction = async function (fn, ...args) {
    const r = await o.call(this, fn, ...args);
    return typeof r === "string" ? r.replace(".css", "-x.css") : r;
  };
  });
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/u.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
