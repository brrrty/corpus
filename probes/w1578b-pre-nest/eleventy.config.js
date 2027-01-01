module.exports = function (c) {
  c.addGlobalData("store", () => ({ u: new Set(["x"]), list: [new (class S {})()] }));
  c.addPreprocessor("p", "*", (data) => { data.other = data.store; data.in = { held: data.store }; });
  return { dir: { input: "src" } };
};
