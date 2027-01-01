module.exports = function (c) {
  c.setTemplateFormats(["md", ...(process.env.NOPE ? ["html"] : [])]);
  return { dir: { input: "src" } };
};
