module.exports = function (c) {
  c.addPlugin(require("./css-plugin"), {});
  return { dir: { input: "src" } };
};
