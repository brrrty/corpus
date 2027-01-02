module.exports = (c) => {
  c.addTemplateFormats(["cust"]);
  c.addExtension("cust", { compile: (s) => async () => s.toUpperCase(), compileOptions: { permalink: false } });
  return { dir: { input: "src" } };
};
