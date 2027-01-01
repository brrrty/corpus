module.exports = (c) => {
  c.addFilter("later", async (s) => s + "!");
  c.addAsyncShortcode("asc", async (s) => "(" + s + ")");
  c.addPairedShortcode("pair", (b) => "<" + b + ">");
  c.addPairedShortcode("apair", async (b) => "<" + b + ">");
  return { dir: { input: "src" } };
};
