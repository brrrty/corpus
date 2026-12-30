const o = { a: 1 };
Object.defineProperty(o, "own", { value: "L" });
o[Symbol.for("s")] = "L";
module.exports = class {
  data() { return { title: o }; }
  render(d) { return "[" + d.title.own + "|" + String(d.title[Symbol.for("s")]) + "|" + d.title.a + "]"; }
};
