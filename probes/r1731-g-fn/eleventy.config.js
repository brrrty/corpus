module.exports = (c) => { c.addCollection("g", (api) => api.getAll().map(p=>p.inputPath)); };
