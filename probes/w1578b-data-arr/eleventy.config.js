module.exports = function (c) {
  c.addGlobalData("store", () => new (class L extends Array {})());
  
  return { dir: { input: "src" } };
};
