const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  TemplateContent.prototype._renderFunction = async function (fn, ...a) { return fn(...a, this); };
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: async (l, p, t) => { const n = (await t.inputContent).length; return (d) => `/${d.pagination.pageNumber}-${n}-${t.inputPath.length}.css`; } }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
