module.exports = function (c) {
  const x = (tag, more) => ({ compile: (s) => (d) => tag + " " + s, ...more });
  c.addTemplateFormats(["Txt", "foo"]);
  c.addExtension(["foo", "Txt"], x("both", { outputFileExtension: "out" }));
  return { templateFormats: ["md"], dir: { input: "src" } };
};
