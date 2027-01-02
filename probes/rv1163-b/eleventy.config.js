module.exports = (c) => {
  c.addTemplateFormats(["cust"]);
  c.addExtension("cust", { compile: (s, inputPath) => async (data) => `CUSTOM ${inputPath} ${data.title} ${data.page.templateSyntax} ${s}` });
  return { dir: { input: "src" } };
};
