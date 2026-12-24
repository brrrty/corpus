module.exports = function (eleventyConfig) {
  eleventyConfig.addCollection("tagList", (collection) => {
    const tags = new Set();
    collection.getAll().forEach((item) => (item.data.tags || []).forEach((t) => tags.add(t)));
    return [...tags];
  });
  return { dir: { input: "src" } };
};
