class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.addFilter("has",(i)=>i.data.store?"y":"n");
  return { dir: { input: "src" } };
};
