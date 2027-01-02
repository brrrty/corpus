module.exports = (c) => {
  c.addTemplateFormats(["cust"]);
  c.addExtension("cust", { compile: (s) => async () => s.toUpperCase() });
  c.addExtension("oth", { compile: (s) => async () => "O" + s });
  return { dir: { input: "src" }, markdownTemplateEngine: "oth" };
};
