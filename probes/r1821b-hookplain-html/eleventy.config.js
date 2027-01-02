module.exports = (c) => {
  c.addTemplateFormats(["cust"]);
  c.addExtension("cust", { compile: (s) => async () => s.toUpperCase(), compileOptions: { permalink: (s, p) => async (data) => "/h/" + data.page.fileSlug + ".html" } });
  return { dir: { input: "src" } };
};
