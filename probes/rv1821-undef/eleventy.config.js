module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: (s, inputPath) => inputPath.includes("skip") ? undefined : async (data) => `C(${inputPath.length},${data.title},${data.page.templateSyntax},${s})` });
  
  return { dir: { input: "src" } };
};
