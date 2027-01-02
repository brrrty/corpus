module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: (s, inputPath) => async (data) => `C<${inputPath}|${data.title}|${data.page.templateSyntax}|${s}>` });
  c.addGlobalData("eleventyComputed", { permalink: () => (data) => "/g/" + data.page.fileSlug + ".html" });
  return { dir: { input: "src" } };
};
