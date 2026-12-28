const two = ["t"];
module.exports = {
  dir: ["d"], two1: two, two2: two, when: new Date(0), copy: ["c"], inner: { list: ["i"] }, il: ["old"],
  eleventyComputed: {
    arr: (d) => d.arr,
    obj: (d) => d.obj,
    gobj: (d) => d.gobj,
    dir: (d) => d.dir || ["none"],
    fromlayout: async (d) => d.fromlayout,
    cond: (d) => (d.it === "p" ? d.cond : ["y"]),
    copy: (d) => [...d.copy],
    ocopy: (d) => ({ ...d.ocopy }),
    when: (d) => d.when,
    fmdate: (d) => d.fmdate,
    two1: (d) => d.two2,
    il: (d) => d.inner.list,
    changed: (d) => { const c = d.changed; return c.slice(0, 1); },
    list: (d) => d.list,
    nan: () => NaN,
    str: (d) => d.str + "",
  },
};
