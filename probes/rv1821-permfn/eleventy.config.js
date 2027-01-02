module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compileOptions: { permalink: (contents, inputPath) => (data) => "/pf/" + data.page.fileSlug + ".html" }, compile: (s, inputPath) => async (data) => `C(${inputPath.length},${data.title},${data.page.templateSyntax},${s})` });
  
  return { dir: { input: "src" } };
};
