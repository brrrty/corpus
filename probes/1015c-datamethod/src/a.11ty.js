module.exports = class { data() { return { shown: this.highlight("yaml", "a: 1") }; } render(d) { return d.shown; } };
