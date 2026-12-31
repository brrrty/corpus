module.exports = (c) => {
  c.addFilter("later", async (s) => s + "!");
  c.addAsyncShortcode("fetch", async (s) => s + "?");
  c.addNunjucksAsyncFilter("cbs", (s, cb) => cb(null, s + "!"));
  c.addNunjucksAsyncFilter("cbl", (s, cb) => setTimeout(() => cb(null, s + "!"), 5));
  c.addPairedShortcode("wrap", (b) => "{" + b + "}");
  return { dir: { input: "src" } };
};
