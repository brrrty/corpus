module.exports = function (c) {
 c.addGlobalData("env", new Set(["x"]));
 c.addCollection("m", (api) => api.getFilteredByTag("post").map(i => ({ ...i.data })));
 return { dir: { input: "src" } };
};
