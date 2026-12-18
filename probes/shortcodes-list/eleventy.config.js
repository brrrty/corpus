module.exports = function (eleventyConfig) {
  const single = Object.keys(eleventyConfig.getShortcodes()).sort().join(",");
  const paired = Object.keys(eleventyConfig.getPairedShortcodes()).sort().join(",");
  eleventyConfig.addGlobalData("seen", single + "|" + paired);
};
