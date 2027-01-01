class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addFilter("has",(i)=>i.data.store?"y":"n");
  return { dir: { input: "src" } };
};
