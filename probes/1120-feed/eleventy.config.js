module.exports = async (c) => {
  const { feedPlugin } = await import("@11ty/eleventy-plugin-rss");
  c.addPlugin(feedPlugin, { type: "atom", outputPath: "/feed.xml", collection: { name: "t", limit: 0 }, metadata: { language: "en", title: "T", subtitle: "S", base: "https://example.com/", author: { name: "A" } } });
  c.addLiquidTag("put", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.environments[this.k] = this.v; return ""; } }));
};
