module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addNunjucksTag("t", (njk) => new (function () {
    this.tags = ["t"];
    this.parse = (parser, nodes) => { const tok = parser.nextToken(); const args = parser.parseSignature(null, true); parser.advanceAfterBlockEnd(tok.value); return new nodes.CallExtension(this, "run", args); };
    this.run = (context) => "[" + context.ctx.collections.post[0].data.a + "]";
  })());
  return { dir: { input: "src" } };
};
