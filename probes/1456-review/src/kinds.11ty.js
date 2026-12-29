const see = require("../see.js");
module.exports = class {
  data() { return { pagination: { data: "list", size: 1, alias: "it" }, same: "s", list1: ["a"], list2: ["a"], n: NaN, n2: 1, nul: "x", und: "x", when: new Date(0), when2: new Date(0), obj: { a: 1 }, meta: { t: "own", u: "u" }, num: 3, bool: false, asy: "own",
    eleventyComputed: {
      same: (d) => d.same + "", list1: (d) => d.list1, list2: (d) => [...d.list2], n: () => NaN, n2: () => 1, nul: () => null, und: () => undefined,
      when: (d) => d.when, when2: () => new Date(0), obj: (d) => ({ ...d.obj }), gobj: (d) => d.gobj, meta: { t: (d) => "M " + d.it }, num: (d) => d.num + 1, bool: (d) => !d.bool, asy: async (d) => "A " + d.it, fresh: (d) => "N " + d.it },
    permalink: (d) => `/kinds/${d.it}/` }; }
  render(d) { return ["same", "list1", "list2", "n", "n2", "nul", "und", "when", "when2", "obj", "gobj", "meta", "num", "bool", "asy", "fresh"].map((k) => see(d, k)).join("\n") + "\n" + see(d.meta, "t"); }
};
