module.exports = (c) => {
  c.addTemplateFormats(["cust"]);
  c.addExtension("cust", { compile: (s) => async () => s.toUpperCase() });
  return { dir: { input: "src" } };
};
