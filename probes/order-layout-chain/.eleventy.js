// Logs, in microtasks after global data is ready, when each engine is asked
// for and when each template joins the map.
const path = require("path");
const { pathToFileURL } = require("url");
module.exports = async function (eleventyConfig) {
  const load = async (f) => (await import(pathToFileURL(path.join(path.dirname(process.argv[1]), "src", f)))).default;
  const [TemplateMap, Manager, TemplateData, TemplateLayout] = await Promise.all(["TemplateMap.js", "Engines/TemplateEngineManager.js", "Data/TemplateData.js", "TemplateLayout.js"].map(load));
  let n = -1;
  const tick = () => { if (++n < 2000) queueMicrotask(tick); };
  const global = TemplateData.prototype.getGlobalData;
  TemplateData.prototype.getGlobalData = function (...a) {
    const p = global.apply(this, a);
    if (!this.__ticking) { this.__ticking = true; p.then(tick); }
    return p;
  };
  const engine = Manager.prototype.getEngine;
  Manager.prototype.getEngine = function (name, map) {
    const fresh = !this.engineCache[name];
    const p = engine.call(this, name, map);
    if (fresh) { console.log("ask", n, name); p.then(() => console.log("got", n, name)); }
    return p;
  };
  const layout = TemplateLayout.prototype.getData;
  TemplateLayout.prototype.getData = async function (...a) {
    console.log("ask", n, this.inputPath);
    const r = await layout.apply(this, a);
    console.log("got", n, this.inputPath);
    return r;
  };
  const add = TemplateMap.prototype.add;
  TemplateMap.prototype.add = async function (t) {
    await add.call(this, t);
    if (t) console.log("added", n, t.inputPath);
  };
  return { markdownTemplateEngine: "liquid", htmlTemplateEngine: "liquid" };
};
