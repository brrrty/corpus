const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  const o = TemplateContent.prototype._renderFunction;
  TemplateContent.prototype._renderFunction = async function (fn, ...args) {
    const r = await o.call(this, fn, ...args);
    return typeof r === "string" ? r.replace(".css", "-x.css") : r;
  };
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: (link, p) => link === undefined ? undefined : typeof link === "string" ? (d) => link.replace("L", d.page.fileSlug) : link }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
