module.exports = class { data() { return { x: 1 }; } render(d) { const l = this.fresh(d.collections.post); this.byRank(l); return l.map((p) => p.data.title).join(); } };
