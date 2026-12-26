let TC = require(require("path").join(require("path").dirname(require("fs").realpathSync(process.argv[1])), "src/TemplateContent.js"));
module.exports = (c) => {
  if (TC.default) TC = TC.default;
  const orig = TC.prototype._renderFunction;
  TC.prototype._renderFunction = async function (fn, ...args) { return fn.call(Object.assign({}, this.config.javascriptFunctions), ...args, this); };
  c.addTemplate("v.foo", "b{}");
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css",  compileOptions: { permalink: async (l, p, t) => { const x = await t.inputContent; return (data) => `${data.page.filePathStem}-${x.trim().length}.css`; } }, compile: (text) => () => String(text) });
  return { dir: { input: "src" } };
};
