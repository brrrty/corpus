let TC = require(require("path").join(require("path").dirname(require("fs").realpathSync(process.argv[1])), "src/TemplateContent.js"));
module.exports = (c) => {
  if (TC.default) TC = TC.default;
  const orig = TC.prototype._renderFunction;
  TC.prototype._renderFunction = async function (fn, ...args) { return fn.call(Object.assign({}, this.config.javascriptFunctions), ...args, this); };
  
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css",  compileOptions: { permalink: async (l, p, t) => `/${"inputContent" in t}-${"config" in t}-${"javascriptFunctions" in t.config}-${Object.keys(t).length}.css` }, compile: (text) => () => String(text) });
  return { dir: { input: "src" } };
};
