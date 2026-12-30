module.exports = (c) => {
  c.on("eleventy.extensionmap", () => { c.addExtension("njk", { compile: (s) => () => "over " + s }); });
};
