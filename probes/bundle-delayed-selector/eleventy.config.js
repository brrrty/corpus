module.exports = function (eleventyConfig) {
  eleventyConfig.addBundle("css", { bundleHtmlContentFromSelector: "style", delayed: true });
  eleventyConfig.addTransform("seen", (content) => content.replace(/red/g, "blue") + "\n" + content.replace(/</g, "&lt;"));
};
