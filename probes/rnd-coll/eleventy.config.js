let n = 0; const d = () => Math.floor(Math.random() * 1e6);
module.exports = (c) => { c.addFilter("d", (x) => x + ":" + d());
c.addCollection("shuf", (api) => api.getFilteredByTag("t").map((p) => [d(), p]).sort((a, b) => a[0] - b[0]).map((p) => p[1]));
c.addTransform("t", function (s) { return s + "<t>" + d() + "</t>"; });
return { dir: { input: "src" } }; };
