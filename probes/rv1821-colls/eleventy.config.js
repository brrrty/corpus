module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: (s, inputPath) => async (data) => `C<${(data.collections.t||[]).map(p=>p.url).join()}|${s}>` });
  
  return { dir: { input: "src" } };
};
