module.exports = (c) => {
  c.addTransform("t", function (content, outputPath) {
    return content + `T this.page=${this.page && this.page.outputPath} arg=${outputPath} this=${this.outputPath}\n`;
  });
  c.addFilter("keynames", (o) => Object.keys(o).join(","));
  c.on("eleventy.after", ({ results }) => {
    for (const r of (results || []).map((r) => JSON.stringify([r.inputPath, r.outputPath, r.url])).sort()) console.log("AFTER", r);
  });
  return { dir: { input: "src" } };
};
