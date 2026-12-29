module.exports = class { data() { return { x: 1 }; } render(d) { return this.tagged(d.collections.post, 'x').map((p) => p.data.title).join() + ','; } };
