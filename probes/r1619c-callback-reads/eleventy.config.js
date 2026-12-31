module.exports = (c) => { c.addCollection("seen", (api) => api.getFilteredByTag("post").map((p) => p.data.m.s.n)); return { dir: { input: "src" } }; };
