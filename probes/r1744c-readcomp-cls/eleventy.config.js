class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", () => new Store());
  
  return { dir: { input: "src" } };
};
