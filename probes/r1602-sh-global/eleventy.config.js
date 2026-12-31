module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  let t = 0; c.addShortcode("inc", () => ++t); c.addShortcode("tot", () => t);
  return { dir: { input: "src" } };
};
