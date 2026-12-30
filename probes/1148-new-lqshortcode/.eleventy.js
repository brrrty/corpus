module.exports = (c) => {
  c.on("eleventy.config", () => { c.addShortcode("ns", () => "late"); });
};
