module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addNunjucksShortcode("n", x => "n" + x);
  c.addNunjucksTag("t", () => new (function () { this.tags = ["t"]; this.parse = (p, nodes) => { const t = p.nextToken(); const a = p.parseSignature(null, true); p.advanceAfterBlockEnd(t.value); return new nodes.CallExtension(this, "run", a); }; this.run = (ctx, x) => "t" + x; })());
  return { dir: { input: "src" } };
};
