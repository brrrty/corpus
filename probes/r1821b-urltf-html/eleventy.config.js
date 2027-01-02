module.exports = (c) => {
  c.addTemplateFormats(["cust"]);
  c.addExtension("cust", { compile: (s) => async () => s.toUpperCase() });
  c.addUrlTransform(({ url }) => url + "?t");
  return { dir: { input: "src" } };
};
