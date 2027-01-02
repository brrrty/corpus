module.exports = (c) => {
  c.addTemplateFormats(["cust"]);
  c.addExtension("cust", { compile: (s) => async () => s.toUpperCase(), compileOptions: { permalink: "raw" } });
  return { dir: { input: "src" } };
};
