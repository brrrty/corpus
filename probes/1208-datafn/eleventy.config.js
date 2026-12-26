let TC = require(require("path").join(require("path").dirname(require("fs").realpathSync(process.argv[1])), "src/TemplateContent.js"));
module.exports = (c) => {
  if (TC.default) TC = TC.default;
  const orig = TC.prototype._renderFunction;
  TC.prototype._renderFunction = async function (fn, ...a) { const r = await orig.call(this, fn, ...a); return typeof r === "string" ? r.replace(".html", "-x.html") : r; };
  
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css",  compileOptions: { permalink: (l, p) => (d) => d.page.filePathStem + ".css" }, compile: (text) => () => String(text) });
  return { dir: { input: "src" } };
};
