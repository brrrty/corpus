let n = 0;
module.exports = function (c) {
  c.addTransform("count", function (content) { n += 1; return content; });
  c.addTransform("show", function (content) { return content + n; });
  return { dir: { input: "src" } };
};
