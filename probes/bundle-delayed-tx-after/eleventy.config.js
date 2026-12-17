module.exports = function (eleventyConfig) {
  eleventyConfig.addBundle("svg", { delayed: true });
  eleventyConfig.addTransform("seen", (content) => content.replace(/<b><\/b>/g, "<i></i>") + "\n" + content.replace(/</g, "&lt;"));
};
