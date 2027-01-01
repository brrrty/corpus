class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
  c.addGlobalData("store", new Map([["a", new Set([1])]]));
  c.addPairedShortcode("box",function(b,o){const d={...this.ctx};return `<${d.title}${b}${o.data.title}>`;});c.addAsyncShortcode("as",async function(i){return `${i.data.title}${this.page.url}`;});
  return { dir: { input: "src" } };
};
