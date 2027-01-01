module.exports = async function (c) {
  const { RenderPlugin } = await import("@11ty/eleventy");
  c.addPlugin(RenderPlugin);
  c.addBundle("css");
  c.addFilter("here", function (v) { return v + "@" + this.page.url; });
  c.addAsyncFilter("slow", async (v) => { await new Promise(r => setTimeout(r, 2)); return "slow(" + v + ")"; });
  c.addShortcode("yr", function (x) { return "yr" + x + this.page.fileSlug; });
  c.addPairedAsyncShortcode("box", async (b, n) => `<box ${n}>${b}</box>`);
  return { dir: { input: "src" } };
};
