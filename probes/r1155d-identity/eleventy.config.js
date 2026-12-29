module.exports = function (c) {

c.addLiquidTag("hi", () => ({ render: () => "HI" }));const lists = new Set(), weak = new WeakSet(), boxes = new Set();
        const seen = (s) => (o) => { const had = s.has(o); s.add(o); return String(had); };
        c.addFilter("idx", (l, o) => l.indexOf(o) + "/" + l.includes(o));
        c.addFilter("is", (a, b) => String(a === b));
        c.addFilter("ctx", function (o, k) { return String(this.ctx[k] === o); });
        c.addFilter("seen", seen(lists));
        c.addFilter("weak", seen(weak));
        c.addFilter("each", (l) => l.map((o) => lists.has(o)).join());
        c.addFilter("boxed", seen(boxes));

return { dir: { input: "src" } };
};
