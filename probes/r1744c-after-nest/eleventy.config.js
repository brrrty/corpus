class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.on("eleventy.before",()=>{});c.addTransform("t",function(s){return s+this.page.url;});c.addGlobalData("fmt",()=>(x)=>"f"+x);c.addGlobalData("when",new Date(0));c.addGlobalData("good",new Map([["k",1]]));
  return { dir: { input: "src" } };
};
