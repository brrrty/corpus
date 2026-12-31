module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addShortcode("sc", function () { return Object.keys(this.ctx).sort().join(); });
  return { dir: { input: "src" } };
};
