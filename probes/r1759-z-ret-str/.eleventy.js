module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); 
  return { templateFormats: "md,html", dir: { input: "src" } };
};
