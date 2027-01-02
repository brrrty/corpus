module.exports = function (c) {
  let n = 0;
  c.addFilter("num", function (item) { n++; return n + item.templateContent; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
