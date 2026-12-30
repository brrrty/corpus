module.exports = (c) => {
  c.addFilter("later", async (s) => s + "!");
  c.addNunjucksAsyncFilter("cbNow", function (s, cb) { cb(null, s + "?"); });
  c.addNunjucksAsyncFilter("cbLater", function (s, cb) { setTimeout(() => cb(null, s + "~"), 5); });
  c.addAsyncFilter("plain", function (s) { return s + "^"; });
  c.addAsyncShortcode("asc", async (s) => "(" + s + ")");
  c.addPairedAsyncShortcode("pasc", async (b) => "{" + b + "}");
  c.addPairedShortcode("wrap", (b) => "{" + b + "}");
  c.addTransform("t", function (s) { return this.page.outputPath.endsWith("rt.xml") ? s : s; });
  return { dir: { input: "src" } };
};
