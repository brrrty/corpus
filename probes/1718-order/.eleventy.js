module.exports = function (c) {
  let n = 0, r = 0;
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (s, p) => { const i = ++n; return (d) => s + " compile " + i + " render " + ++r; } });
  c.addTemplate("m.txt", "m", {});
  c.addTemplate("c.txt", "c", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
