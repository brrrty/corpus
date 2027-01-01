class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addCollection("m",(a)=>a.getFilteredByTag("post").map(i=>Object.assign({},i.data,{n:1})));
  return { dir: { input: "src" } };
};
