module.exports = (c) => {
  c.addTemplateFormats(["cust","cust3"]);
  c.addExtension("cust", { compile: async function (s, inputPath) { return async function (data) { return `C<${typeof this.defaultRenderer}|${s}>`; }; } });
  
  return { dir: { input: "src" } };
};
