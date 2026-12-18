module.exports = function (eleventyConfig) {
  eleventyConfig.addBundle("css");
  const single = Object.keys(eleventyConfig.getShortcodes()).sort().join(",");
  const paired = Object.keys(eleventyConfig.getPairedShortcodes()).sort().join(",");
  eleventyConfig.addGlobalData("seen", single + "|" + paired);
};
