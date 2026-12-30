const S = Symbol("s");
const R = Symbol.for("r");
const list = [{ a: 1, b: { c: 2 } }, 5];
const o = { a: 1, in: { b: 2 } };
const stats = { jpeg: [{ url: "/x.jpg" }] };
Object.defineProperty(stats, "meta", { value: { src: "first" } });
function mark(v) {
  list[S] = v;
  list[0][S] = { v };
  list[0].b[R] = v;
  o[R] = v;
  o.in[S] = v;
  return "";
}
function hide(v) {
  stats.meta.src = v;
  Object.defineProperty(o, "hid", { value: v, configurable: true });
  Object.defineProperty(o.in, "hid", { value: v, configurable: true });
  return "";
}
module.exports = { list, o, stats, mark, hide };
