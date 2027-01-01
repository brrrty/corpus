class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addPreprocessor("a","njk",(d,t)=>{const k={...d};d.cp=k;return t+k.title;});c.addPreprocessor("b","*",(d)=>{d.w=Object.keys(d).length>2;});
  return { dir: { input: "src" } };
};
