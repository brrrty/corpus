module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.addNunjucksTag("zz", () => new (class { constructor() { this.tags = ["zz"]; } parse(p, nodes) { const t = p.nextToken(); p.advanceAfterBlockEnd(t.value); return new nodes.CallExtension(this, "run"); } run() { return "late tag"; } })());
  });
};
