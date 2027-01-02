module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: (s) => async (data) => `<div>\n\n${s}\n</div>\n\n    code` });
  
  return { dir: { input: "src" } };
};
