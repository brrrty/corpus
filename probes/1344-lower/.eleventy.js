module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => () => tag + " " + s });
  c.addTemplateFormats(["txt", "Bar"]);
  c.addExtension("txt", x("lower"));
  c.addExtension("TXT", x("upper"));
  c.addExtension("Bar", x("one"));
  c.addExtension("BAR", x("two"));
  return { templateFormats: ["md"], dir: { input: "src" } };
};
