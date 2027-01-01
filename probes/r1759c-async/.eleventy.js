module.exports = async function (c) {
  c.setTemplateFormats(["html"]); await null; c.setTemplateFormats(null);
  return { templateFormats: ["md"], dir: { input: "src" } };
};
