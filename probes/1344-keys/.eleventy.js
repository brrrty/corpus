module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => () => tag + " " + s });
  c.addTemplateFormats("txt");
  c.addExtension("TXT", x("upper"));
  c.addExtension("txt", x("lower"));
  c.addExtension("MD", x("md-upper"));
  c.addExtension("Bar", x("bar"));
  return { templateFormats: ["md"], dir: { input: "src" } };
};
