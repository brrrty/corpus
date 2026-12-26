module.exports = function (c) {
  c.addPlugin(require("./css-plugin"), {});
  
  return { templateFormats: [], dir: { input: "src" } };
};
