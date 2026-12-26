module.exports = function (c) {
  c.addPlugin(require("./css-plugin"), {});
  
  return { templateFormats: ["md"], dir: { input: "src" } };
};
