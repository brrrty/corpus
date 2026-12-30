module.exports = async (c) => {
  const { RenderPlugin } = await import("@11ty/eleventy");
  c.addPlugin(RenderPlugin);
  c.addFilter("later", async (s) => s + "!");
  c.addNunjucksAsyncFilter("now", (s, cb) => cb(null, s + "!"));
  c.addShortcode("ash", async (s) => "(" + s + ")");
  c.addPairedShortcode("apw", async (b) => "{" + b + "}");
  return { dir: { input: "src" } };
};
