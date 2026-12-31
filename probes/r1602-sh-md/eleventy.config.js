module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addShortcode("adds", (l) => { l.push(9); return "k"; });
  c.setLibrary && 0;
  return { dir: { input: "src" } };
};
