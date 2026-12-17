module.exports = function (eleventyConfig) {
  eleventyConfig.addTransform("seen", (content) => content.replace(/<b><\/b>/g, "<i></i>") + "\n" + content.replace(/</g, "&lt;"));
  eleventyConfig.addBundle("svg", { delayed: true });
};
