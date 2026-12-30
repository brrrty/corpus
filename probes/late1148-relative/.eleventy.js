module.exports = (c) => {
  c.on("eleventy.config", () => { c.addPassthroughCopy("*.png", { mode: "html-relative" }); });
};
