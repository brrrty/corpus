let TC;
try { TC = require(require("path").join(require("path").dirname(require("fs").realpathSync(process.argv[1])), "src/TemplateContent.js")); }
catch { TC = require("@11ty/eleventy/src/TemplateContent.js"); }
if (TC.default) TC = TC.default;
const orig = TC.prototype._renderFunction;
const pass = async function (fn, ...args) { return fn.call(Object.assign({}, this.config.javascriptFunctions), ...args, this); };
const enc = (v) => "/" + Buffer.from(JSON.stringify(v)).toString("hex") + ".css";
module.exports = (c) => {
  TC.prototype._renderFunction = pass;
  
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css",  compileOptions: { permalink: (l, p) => (d) => "/this.css" }, compile: function (text) { const c = this.config; const o = JSON.stringify([["dir","directories","ignores","pathPrefix","javascriptFunctions","uses"].filter((k) => k !== "uses").map((k) => k in c), c.dir, c.pathPrefix, typeof c.directories]); return () => o; } });
  return { dir: { input: "src", includes: "inc" }, pathPrefix: "/pp/" };
};
