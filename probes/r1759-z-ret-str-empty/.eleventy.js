module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); 
  return { templateFormats: "", dir: { input: "src" } };
};
