// Logs the order 11ty adds templates to its map.
const path = require("path");
const { pathToFileURL } = require("url");
module.exports = async function (eleventyConfig) {
  const src = path.join(path.dirname(process.argv[1]), "src/TemplateMap.js");
  const TemplateMap = (await import(pathToFileURL(src))).default;
  const add = TemplateMap.prototype.add;
  TemplateMap.prototype.add = async function (t) {
    await add.call(this, t);
    if (t) console.log("added", t.inputPath);
  };
  eleventyConfig.addPreprocessor("hide", "*", (data) => {
    if (data.hide) return false;
  });
  eleventyConfig.addLayoutAlias("base", "layouts/base.njk");
  eleventyConfig.addLayoutAlias("default", "layouts/default.njk");
  eleventyConfig.addLayoutAlias("post", "layouts/post.njk");
  eleventyConfig.addCollection("tagList", (collection) => {
    const tags = new Set();
    collection.getAll().forEach((item) => (item.data.tags || []).forEach((t) => tags.add(t)));
    return [...tags];
  });
  eleventyConfig.addCollection("order", (collection) => collection.getAll().map((i) => i.inputPath));
  return { markdownTemplateEngine: "liquid" };
};
