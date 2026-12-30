module.exports = (c) => {
  c.on("eleventy.config", () => { c.addFilter("nf", () => "late"); });
};
