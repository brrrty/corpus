module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: (s, inputPath) => async (data) => `C(${inputPath.length},${data.title},${data.page.templateSyntax},${s})` });
  c.setFrontMatterParsingOptions({ excerpt: true });
  return { dir: { input: "src" } };
};
