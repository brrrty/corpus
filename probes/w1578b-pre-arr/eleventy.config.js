module.exports = function (c) {
  c.addGlobalData("store", () => new (class L extends Array {})());
  c.addPreprocessor("p", "*", (data) => { data.other = data.store; data.in = { held: data.store }; });
  return { dir: { input: "src" } };
};
