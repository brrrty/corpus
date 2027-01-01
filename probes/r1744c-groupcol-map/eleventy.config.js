class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addCollection("m",(a)=>{const o={};for(const i of a.getFilteredByTag("post")){(o[i.data.title] ??= []).push({...i.data});}return o;});
  return { dir: { input: "src" } };
};
