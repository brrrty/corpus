module.exports = class { data() { return { x: 1 }; } async render(d) { return String(this.cached(d.collections.post) === this.cached(d.collections.post)); } };
