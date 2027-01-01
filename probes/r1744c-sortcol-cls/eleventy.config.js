class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", () => new Store());
  c.addCollection("m",(a)=>a.getFilteredByTag("post").sort((x,y)=>y.data.title.localeCompare(x.data.title)));
  return { dir: { input: "src" } };
};
