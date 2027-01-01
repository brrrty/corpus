module.exports = function (c) {
  c.addExtension("njk", { key: "njk", compile: (s) => async function (d) { const r = await this.defaultRenderer(d); return "W[" + r + "]"; } });
  c.addTemplate("v.njk", "virt {{ page.url }}", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
