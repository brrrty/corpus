module.exports = (c) => {
  c.addFilter("n", function () { return require("v8").deserialize(require("v8").serialize(this.page)).url; });
  return { dir: { input: "src" } };
};
