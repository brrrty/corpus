module.exports = (c) => {
  if (c.addBundle) c.addBundle("css");
  c.addFilter("later", async (s) => s + "!");
  c.addFilter("up", (s) => String(s).toUpperCase());
  c.addShortcode("sc", (s) => "{" + s + "}");
  c.addAsyncShortcode("asc", async (s) => "(" + s + ")");
  c.addPairedShortcode("pair", (b) => "<" + b + ">");
  return { dir: { input: "src" } };
};
