module.exports = function (c) {
c.addLiquidTag("hi", () => ({ render: () => "HI" }));const all = new Set(); const seen = (s) => (o) => { const had = s.has(o); s.add(o); return String(had); }; c.addFilter("seen", seen(all));c.addFilter("is", (a, b) => String(a === b)); c.addFilter("cp", (l, o) => l.indexOf(o));c.addFilter("mk", () => [{ a: 1 }, { a: 2 }]); c.addFilter("rev", (l) => [...l].reverse());
return { dir: { input: "src" } };
};
