module.exports = function (c) {
c.addLiquidTag("hi", () => ({ render: () => "HI" }));const all = new Set(); const seen = (s) => (o) => { const had = s.has(o); s.add(o); return String(had); }; c.addFilter("seen", seen(all));
return { dir: { input: "src" } };
};
