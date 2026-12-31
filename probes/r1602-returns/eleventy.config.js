module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  [undefined, null, 3, {a:1}, [1,2]].forEach((v, i) => c.addShortcode("ret" + i, () => v));
  c.addPairedShortcode("pu", () => undefined);
  return { dir: { input: "src" } };
};
