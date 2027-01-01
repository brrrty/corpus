class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addGlobalData("other",{k:new Set([1]),n:"n"});c.addFilter("only",(o)=>({...o,z:1}));
  return { dir: { input: "src" } };
};
