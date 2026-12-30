module.exports = class { data() { return { x: 1 }; } async render(d) { return (await this.slowTagged(d.collections.post, 'x')).map((p) => p.data.title).join() + ','; } };
