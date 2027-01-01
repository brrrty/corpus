class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addFilter("id",(v)=>v);c.addCollection("m",(a)=>a.getFilteredByTag("post").map(i=>({...i.data})));
  return { dir: { input: "src" } };
};
