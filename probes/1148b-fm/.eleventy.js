module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.setFrontMatterParsingOptions && c.setFrontMatterParsingOptions({ excerpt: true });
  });
};
