module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); 
  return { templateFormats: false, dir: { input: "src" } };
};
