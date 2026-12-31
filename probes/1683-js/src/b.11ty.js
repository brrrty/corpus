globalThis.n = (globalThis.n || 0) + 1;
const mine = globalThis.n;
module.exports = class { data() { return { v: "b" }; } render(d) { return d.v + mine + d.page.url; } };
