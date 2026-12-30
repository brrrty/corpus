module.exports = (p, o) => { p.ignores.add("skip.njk"); p.addGlobalData("g", () => "late"); p.namespace("n_", () => { p.addCollection("c", () => [1]); }); };
