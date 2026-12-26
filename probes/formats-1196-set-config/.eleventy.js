module.exports = function (c) {
  c.setTemplateFormats(["md"]);
  c.addPlugin(require("./css-plugin"), {});
  return { dir: { input: "src" } };
};
