module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: (s) => async () => s.toUpperCase() });
  
  return { dir: { input: "src" } };
};
