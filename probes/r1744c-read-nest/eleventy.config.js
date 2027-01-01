class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.addFilter("id",(v)=>v);c.addCollection("m",(a)=>a.getFilteredByTag("post").map(i=>({...i.data})));
  return { dir: { input: "src" } };
};
