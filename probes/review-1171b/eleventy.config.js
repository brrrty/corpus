class Entry { constructor(n) { this.name = n; this.html = "<b>&" + n; this.nan = NaN; this.neg = -0; this.kids = []; this.big = 1e21; } hi() { return 1; } }
class Shadow extends Entry { #p = 1; static name = "Other"; constructor(n) { super(n); this.hi = "own"; this.constructor2 = 1; } }
class Json extends Entry { toJSON() { return "j"; } }
class Tag extends Entry { get [Symbol.toStringTag]() { return "Tagged"; } }
class Iter extends Entry { *[Symbol.iterator]() { yield 1; } }
class Hidden extends Entry { constructor(n) { super(n); Object.defineProperty(this, "secret", { value: 1, enumerable: false }); } }
class Acc extends Entry { constructor(n) { super(n); Object.defineProperty(this, "acc", { get() { return "a"; }, enumerable: true }); } }
class Txt extends Entry { toString() { return "txt"; } }
class Val extends Entry { valueOf() { return 7; } }
class Arr extends Array {}
function Old(n) { this.name = n; } Old.prototype.hi = function () { return 1; };
function Old2(n) { this.name = n; } Old2.prototype = { hi() { return 1; }, kind: "k" };
const reg = [];
module.exports = (c) => {
  const mk = (K) => (t) => [new K(t)];
  c.addFilter("e", mk(Entry)); c.addFilter("shadow", mk(Shadow)); c.addFilter("jsn", mk(Json)); c.addFilter("tag", mk(Tag));
  c.addFilter("iter", mk(Iter)); c.addFilter("hidden", mk(Hidden)); c.addFilter("acc", mk(Acc)); c.addFilter("txt", mk(Txt)); c.addFilter("val", mk(Val));
  c.addFilter("old", mk(Old)); c.addFilter("old2", mk(Old2)); c.addFilter("frozen", (t) => [Object.freeze(new Entry(t))]);
  c.addFilter("nul", (t) => { const o = Object.create(null); o.name = t; return [o]; });
  c.addFilter("oc", (t) => { const o = Object.create({ inh: "i" }); o.name = t; return [o]; });
  c.addFilter("arr", (t) => Arr.from([new Entry(t)]));
  c.addFilter("shared", (t) => { const k = new Entry(t); return { a: k, b: k, l: [k, k], s: k.kids, t: k.kids }; });
  c.addAsyncFilter("ae", async (t) => [new Entry(t)]);
  c.addNunjucksAsyncFilter("nae", (t, cb) => cb(null, [new Entry(t)]));
  c.addNunjucksGlobal("mkg", (t) => [new Entry(t)]);
  c.addFilter("reg", (t) => { reg.push(new Entry(t)); return reg; });
  c.addFilter("regcount", () => reg.length);
  c.addFilter("ctxname", function (t) { return this.ctx.l[0].name; });
  c.addFilter("ctxbump", function (t) { this.ctx.l[0].name = "B"; return ""; });
  c.addFilter("ctxkid", function (t) { this.ctx.l[0].kids.push(1); return ""; });
  c.addFilter("ident", (x, y) => y);
  c.addFilter("typ", (l) => typeof l[0]);
  c.addFilter("jlen", (l) => JSON.stringify(l).length);
  c.addFilter("keepfirst", (l) => l.slice(0, 1));
  c.addFilter("wrap", (l) => ({ l }));
  c.addPairedShortcode("ps", (body, l) => body + (l ? l.length : ""));
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
