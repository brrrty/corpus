let n = 0;
let current = "";
module.exports = function (c) {
  c.addTransform("count", async function (content) { n += 1; current = this.page.url; await null; return content + n; });
  c.addTransform("show", function (content) { return content + current; });
  return { dir: { input: "src" } };
};
