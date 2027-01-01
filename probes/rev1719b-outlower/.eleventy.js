module.exports = function (c) {
  const x = (tag, more) => ({ compile: (s) => (d) => tag + " " + s, ...more });
  c.addTemplateFormats("css2");
  c.addExtension("css2", x("lower", { outputFileExtension: "css" }));
  c.addExtension("CSS2", x("upper", { outputFileExtension: "zzz" }));
  return { templateFormats: ["md"], dir: { input: "src" } };
};
