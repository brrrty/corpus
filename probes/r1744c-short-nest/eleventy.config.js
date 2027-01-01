class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", { name: "N", u: new Set(["x"]), list: [new Store(), "b"] });
  c.addPairedShortcode("box",function(b,o){const d={...this.ctx};return `<${d.title}${b}${o.data.title}>`;});c.addAsyncShortcode("as",async function(i){return `${i.data.title}${this.page.url}`;});
  return { dir: { input: "src" } };
};
