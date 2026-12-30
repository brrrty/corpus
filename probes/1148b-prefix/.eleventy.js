module.exports = (c) => {
  c.addFilter("keep", (x) => x);
  c.on("eleventy.config", () => {
    c.pathPrefix = "/sub/";
    c.dir = { output: "other" };
  });
};
