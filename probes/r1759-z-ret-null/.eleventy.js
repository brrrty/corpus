module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); 
  return { templateFormats: null, dir: { input: "src" } };
};
