let current = "";
module.exports = function (c) {
  c.addTransform("set", async function (content) { await new Promise((r) => setTimeout(r, 20)); current = this.page.url; return content; });
  c.addTransform("show", function (content) { return content + current; });
  return { dir: { input: "src" } };
};
