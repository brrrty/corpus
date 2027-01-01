module.exports = function (c) {
  let r = 0;
  c.addShortcode("n", () => String(++r));
  c.addTemplate("m.md", "m {% n %}", {});
  c.addTemplate("c.md", "c {% n %}", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
