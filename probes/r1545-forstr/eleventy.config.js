module.exports = (c) => {
  c.addFilter("later", async (s) => s + "!");
  c.addFilter("bad", async (s) => { throw new Error("no"); });
  c.addAsyncShortcode("asc", async (s) => "(" + s + ")");
  c.addPairedShortcode("wrap", (b) => "{" + b + "}");
  return { dir: { input: "src" } };
};
