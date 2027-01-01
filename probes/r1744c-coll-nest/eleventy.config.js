class Store { constructor() { this.u = 1; } }
module.exports = function (c) {
 c.addGlobalData("store", { p: "p", u: new Set(["x"]), list: [new Store(), 2] });
 c.addCollection("m", (api) => api.getAll().filter(i => i.data.title).map(i => ({ ...i.data, url: i.url })));
 c.addCollection("s", (api) => api.getFilteredByTag("post").map(i => { i.data.extra = "e"; return i; }));
 c.addFilter("titles", (l) => l.map(i => i.data.title).join());
 c.addFilter("copy", (l) => l.map(i => ({ ...i.data })).map(d => d.title + typeof d.store).join());
 return { dir: { input: "src" } };
};
