class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addNunjucksGlobal("g", 5);
  return { dir: { input: "src" } };
};
