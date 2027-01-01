class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.addCollection("m",(a)=>a.getFilteredByTag("post").sort((x,y)=>y.data.title.localeCompare(x.data.title)));
  return { dir: { input: "src" } };
};
