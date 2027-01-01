module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); 
  return { templateFormats: [].concat([]), dir: { input: "src" } };
};
