module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  let n = 0; c.addShortcode("count", (x) => { n++; return x + n; });

  return { dir: { input: "src" } };
};
