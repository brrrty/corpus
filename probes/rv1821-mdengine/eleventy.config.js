module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: (s, inputPath) => async (data) => `C<${inputPath}|${data.title}|${data.page.templateSyntax}|${s}>` });
  c.addExtension("two", { compile: (s) => async () => `TWO ${s}` });
  return { dir: { input: "src" }, markdownTemplateEngine: "two", htmlTemplateEngine: "two" };
};
