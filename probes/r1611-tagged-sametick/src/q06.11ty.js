module.exports = class { data() { return { x: 1 }; } async render(d) { const l = d.collections.post; return (await this.tagged(l, 'x')).map((p) => p.data.title).join() + ','; } };
