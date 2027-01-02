module.exports = function (c) {
  const seen = [];
  c.on("eleventy.after", () => require("fs").writeFileSync("_site/seen.txt", seen.join("\n")));
  c.addFilter("log1", function (item) { const t = item.templateContent; seen.push(item.url); return t; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
