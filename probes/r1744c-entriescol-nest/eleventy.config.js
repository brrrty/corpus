class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.addCollection("m",(a)=>a.getFilteredByTag("post").map(i=>Object.fromEntries(Object.entries(i.data).filter(([k])=>k!=="collections"))));
  return { dir: { input: "src" } };
};
