module.exports = class { data() { return { pagination: { data: "n", size: 1 }, n: Array.from({length:40},(_, i)=>i), permalink: (d) => `/pag/${d.pagination.pageNumber}/` }; }
 async render(d) { const big = "x".repeat(60000); const a = await Promise.all([0,1,2,3].map((i) => this.renderTransforms(`<a href="/${i}/">${big}</a>`, d.page, "https://p.com/"))); return a.join("\n"); } };
