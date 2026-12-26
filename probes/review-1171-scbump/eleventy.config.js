class Base { get label() { return "l" + this.name; } hello() { return "hi " + this.name; } }
class Entry extends Base {
  constructor(n, i) { super(); this.name = n; this.n = i; this.tags = ["x", n]; this.o = { deep: n };
    this.map = new Map([["k", n]]); this.date = new Date(0); this.nil = null; this.und = undefined; this.length2 = 2; }
}
class Fn { constructor(n) { this.name = n; this.arrow = () => "arrow " + this.name; this.plain = function () { return "plain " + this.name; }; } }
class Len { constructor() { this.length = 2; this.name = "len"; } }
class Tree { constructor(n) { this.name = n; this.kids = []; } }
class Num { constructor() { this.b = 1; this[2] = "two"; this[1] = "one"; } }
class Holder { constructor(l) { this.list = l; } }
const cached = [new Entry("c1", 1), new Entry("c2", 2)];
const plainCached = [{ name: "p1" }, { name: "p2" }];
module.exports = (c) => {
  c.addFilter("entries", (t) => t.split(" ").map((x, i) => new Entry(x, i)));
  c.addFilter("one", (t) => new Entry(t, 1));
  c.addFilter("fns", (t) => [new Fn(t)]);
  c.addFilter("len", () => [new Len()]);
  c.addFilter("num", () => [new Num()]);
  c.addFilter("hold", (t) => ({ h: new Holder([new Entry(t, 1)]), plain: 1 }));
  c.addFilter("tree", (t) => { const a = new Tree(t), b = new Tree("kid"); a.kids.push(b); b.parent = a; return [a]; });
  c.addFilter("cached", () => cached);
  c.addFilter("touch", (t) => { cached[0].name = t; return ""; });
  c.addFilter("plainCached", () => plainCached);
  c.addFilter("plainTouch", (t) => { plainCached[0].name = t; return ""; });
  c.addFilter("bump", (l) => { l[0].name = "bumped"; return ""; });
  c.addFilter("bumpHeld", (h) => { h.h.list[0].name = "bumped"; return ""; });
  c.addFilter("count", (l) => l.length);
  c.addFilter("same", (l) => l);
  c.addFilter("names", (l) => l.map((x) => x.hello()).join());
  c.addFilter("bumpKids", (l) => { l.push("more"); return ""; });
  c.addShortcode("sc", (l) => l[0].hello());
  c.addShortcode("scbump", (l) => { l[0].name = "sc"; return ""; });
  return { dir: { input: "src" } };
};
