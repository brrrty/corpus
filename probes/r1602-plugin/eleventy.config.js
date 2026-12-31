module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addPlugin((c) => { c.addShortcode("pl", x => "pl" + x); });
  return { dir: { input: "src" } };
};
