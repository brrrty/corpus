module.exports = class { data() { return { x: 1 }; } async render(d) { return this.byRank(this.fresh(d.collections.post)).map((p) => p.data.title).join(); } };
