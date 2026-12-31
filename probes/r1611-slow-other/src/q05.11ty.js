module.exports = class { data() { return { x: 1 }; } async render(d) { const l = d.collections.post; this.sortKept('x'); return 'sorted'; } };
