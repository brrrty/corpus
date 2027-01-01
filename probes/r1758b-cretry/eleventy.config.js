module.exports = function (c) {
  const F = {
    sets() { const had = "mine" in this; this.mine = 1; return String(had); },
    memo(v) { if (!this.fmt) this.fmt = new Intl.NumberFormat("en-US"); return this.fmt.format(v); },
    orMemo(v) { this.opts = this.opts || { pad: 3 }; return String(v).padStart(this.opts.pad, "0"); },
    nullish(v) { this.opt2 ??= { pad: 3 }; return String(v).padStart(this.opt2.pad, "0"); },
    count() { this.n = (this.n || 0) + 1; return this.n; },
    tmp(v) { this.value = v; return "v" + this.value; },
    keysOf() { return Object.keys(this).length; },
    spreads(v) { const self = { ...this }; return self.page.url + v; },
    child(v) { const o = Object.create(this); o.label = v; return [Object.keys(o).join(), "label" in this].join("/"); },
    viaHelper(v) { return helper.call(this, v); },
    callsOther(v) { return c.getFilter("tmp").call(this, v) + this.value; },
  };
  function helper(v) { this.h = v; return this.h + 1; }
  for (const [n, f] of Object.entries(F)) c.addFilter(n, f);
  c.addAsyncFilter("amemo", async function (v) { this.am = this.am || (await Promise.resolve(5)); return v + this.am; });
  c.addFilter("rd", (l) => l.map((i) => i.content).join());
  return { dir: { input: "src" } };
};
