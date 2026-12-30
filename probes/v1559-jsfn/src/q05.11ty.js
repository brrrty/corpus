module.exports = class { data() { return { x: 1 }; } async render(d) { return this.jsTagged(d.collections.post, 'x').map((p) => p.data.title).join(); } };
