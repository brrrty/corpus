exports.data = { date: new Date("2020-01-05T00:00:00Z"), tags: "t", list: ["x", "y"], pagination: { data: "list", size: 1, alias: "it" }, permalink: (d) => `pj/${d.it}/index.html` };
exports.render = (d) => JSON.stringify(Object.keys(d.page)) + d.page.outputPath;
