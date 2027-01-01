module.exports = function (c) {
 c.addGlobalData("env", () => new Map([["a", new Set([1])]]));
 c.addCollection("m", (api) => api.getFilteredByTag("post").map(i => ({ ...i.data, url: i.url })));
 return { dir: { input: "src" } };
};
