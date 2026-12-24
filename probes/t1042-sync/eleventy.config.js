let current = "";
module.exports = function (c) {
  c.addTransform("set", function (content) { current = this.page.url; return content; });
  c.addTransform("show", function (content) { return content + current; });
  return { dir: { input: "src" } };
};
