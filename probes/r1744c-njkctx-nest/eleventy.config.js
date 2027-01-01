class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.addNunjucksGlobal("g", 5);
  return { dir: { input: "src" } };
};
