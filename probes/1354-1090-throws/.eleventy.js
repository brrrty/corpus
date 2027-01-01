module.exports = function (c) {
  const { Liquid } = require("liquidjs");
  c.setLibrary("liquid", new Liquid({ extname: ".liquid", dynamicPartials: false, strictFilters: true, root: ["src/_includes"] }));
  class Odd extends Error { constructor(m) { super(m); this.name = "Odd"; this.code = 7; } }
  const why = {
    error: () => new Error("a <b> & c"),
    type: () => { try { return missing; } catch (e) { return e; } },
    odd: () => new Odd("odd one"),
    empty: () => new Error(""),
    text: () => "just text",
    number: () => 42,
    zero: () => 0,
    no: () => false,
    nothing: () => undefined,
    nul: () => null,
    object: () => ({ a: 1, message: "m" }),
    list: () => [1, [2, 3], "x"],
  };
  c.addFilter("rejects", async (v) => { throw why[v](); });
  c.addFilter("returns", (v) => Promise.reject(why[v]()));
  c.addLiquidFilter("late", (v) => new Promise((_, no) => setTimeout(() => no(why[v]()), 5)));
  c.addFilter("ok", async (v) => v + "!");
  c.addFilter("kind", (v) => `${Object.prototype.toString.call(v)} ${v && v.message}`);
  c.addFilter("throws", (v) => { throw why[v](); });
  c.addShortcode("code", async (v) => { throw why[v](); });
  return { dir: { input: "src" } };
};
