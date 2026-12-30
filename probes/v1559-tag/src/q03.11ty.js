module.exports = class { data() { return { x: 1 }; } async render(d) { return String(this.withTag(d.collections.post).tag); } };
