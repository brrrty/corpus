const S = Symbol.for("s");
const list = [{ a: 1 }];
const o = { a: 1, in: { b: 2 } };
const stats = { jpeg: [1] };
Object.defineProperty(stats, "meta", { value: { src: "first" } });
o[S] = "load";
function mark(v) {
  list[S] = v;
  list[0][S] = v;
  o[S] = v;
  o.in[S] = v;
  stats.meta.src = v;
  return "";
}
module.exports = { list, o, stats, mark, src: () => stats.meta.src, own: () => String(o[S]) };
