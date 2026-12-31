module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addAsyncShortcode("as", async (x) => "s" + x);
  c.addPairedAsyncShortcode("aw", async (b, x) => b + x);
  return { dir: { input: "src" } };
};
