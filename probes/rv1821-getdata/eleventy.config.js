module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { getData: async (p) => ({ title: "GD", extra: "E" }), compile: (s, inputPath) => async (data) => `C<${data.title}|${data.extra}|${s}>` });
  
  return { dir: { input: "src" } };
};
