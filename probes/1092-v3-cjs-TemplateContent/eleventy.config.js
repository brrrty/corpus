const T = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  const orig = T.prototype._renderFunction;
  T.prototype._renderFunction = async function (fn, ...args) {
    const r = await orig.call(this, fn, ...args);
    return typeof r === "string" ? r.replace(".css", "-x.css") : r;
  };
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/u.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
