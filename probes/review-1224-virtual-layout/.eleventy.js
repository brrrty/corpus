module.exports = function (c) {
  c.addPlugin(require("./css-plugin"), {});
  
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
