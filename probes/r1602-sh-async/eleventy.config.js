module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addAsyncShortcode("ada", async (l) => { await 1; l.push(9); return "k"; });
  return { dir: { input: "src" } };
};
