// Logs, in microtasks after global data is ready, when 11ty asks for each
// layout's data, when that settles, and when each template joins the map.
const path = require("path");
const { pathToFileURL } = require("url");
module.exports = async function (eleventyConfig) {
  const load = async (f) => (await import(pathToFileURL(path.join(path.dirname(process.argv[1]), "src", f)))).default;
  const [TemplateMap, TemplateLayout, TemplateData] = await Promise.all(["TemplateMap.js", "TemplateLayout.js", "Data/TemplateData.js"].map(load));
  let n = -1;
  const tick = () => { if (++n < 2000) queueMicrotask(tick); };
  const global = TemplateData.prototype.getGlobalData;
  TemplateData.prototype.getGlobalData = function (...a) {
    const p = global.apply(this, a);
    if (!this.__ticking) { this.__ticking = true; p.then(tick); }
    return p;
  };
  const data = TemplateLayout.prototype.getData;
  TemplateLayout.prototype.getData = async function (...a) {
    console.log("ask", n, this.inputPath);
    const r = await data.apply(this, a);
    console.log("got", n, this.inputPath);
    return r;
  };
  const add = TemplateMap.prototype.add;
  TemplateMap.prototype.add = async function (t) {
    await add.call(this, t);
    if (t) console.log("added", n, t.inputPath);
  };
  eleventyConfig.addLayoutAlias("base", "layouts/base.njk");
  eleventyConfig.addLayoutAlias("default", "layouts/default.njk");
  eleventyConfig.addLayoutAlias("post", "layouts/post.njk");
  return { markdownTemplateEngine: "liquid" };
};
