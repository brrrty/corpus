module.exports = (c) => { c.addCollection("g", (api) => api.getFilteredByTag("posts").map(p=>p.inputPath)); };
