module.exports = class { data() { return { x: 1, eleventyComputed: { t(d) { return this.tagged(d.collections.post, 'x').map((p) => p.data.title).join(); } } }; } render(d) { return d.t; } };
