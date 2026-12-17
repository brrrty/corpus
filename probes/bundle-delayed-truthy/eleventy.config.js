module.exports = function (eleventyConfig) {
  eleventyConfig.addBundle("svg", { delayed: "yes" });
  eleventyConfig.addTransform("seen", (content) => content + "\n" + content.replace(/</g, "&lt;"));
};
