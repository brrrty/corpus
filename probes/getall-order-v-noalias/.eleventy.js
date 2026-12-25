module.exports = function (eleventyConfig) {
  eleventyConfig.addPreprocessor("hide", "*", (data) => {
    if (data.hide) return false;
  });
  eleventyConfig.addCollection("tagList", (collection) => {
    const tags = new Set();
    collection.getAll().forEach((item) => (item.data.tags || []).forEach((t) => tags.add(t)));
    return [...tags];
  });
  eleventyConfig.addCollection("order", (collection) => collection.getAll().map((i) => i.inputPath));
  return { markdownTemplateEngine: "liquid" };
};
