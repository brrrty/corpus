module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addPairedShortcode("two", (b, x) => "p" + x); c.addShortcode("two", x => "s" + x);
  return { dir: { input: "src" } };
};
