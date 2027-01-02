module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compileOptions: { permalink: "raw" }, compile: (s, inputPath) => async (data) => `C<${inputPath}|${data.title}|${data.page.templateSyntax}|${s}>` });
  
  return { dir: { input: "src" } };
};
