class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", process.env);
  c.addNunjucksGlobal("g", 5);
  return { dir: { input: "src" } };
};
