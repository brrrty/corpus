const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  const o = TemplateContent.prototype._renderFunction;
  Object.defineProperty(TemplateContent.prototype, "_renderFunction", { configurable: true, writable: true, value: (async function (fn, ...args) {
    const r = await o.call(this, fn, ...args);
    return typeof r === "string" ? r.replace(".css", "-x.css") : r;
  }) });
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/u.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
