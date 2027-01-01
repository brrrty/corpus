module.exports = function (c) {
  c.addGlobalData("store", () => new Map([["a", new Set([1])]]));
  c.addPreprocessor("p", "*", (data) => { data.other = data.store; data.in = { held: data.store }; });
  return { dir: { input: "src" } };
};
