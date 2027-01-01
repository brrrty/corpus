module.exports = function (c) {
  const forIn = (t) => { const k = []; for (const x in t) k.push(x); return k.join(); };
  const fns = {
    keys() { return Object.keys(this).join(); },
    forin() { return forIn(this); },
    has() { return ["env", "ctx", "blocks", "exported", "page", "eleventy", "lookup", "getVariables", "zzz"].map((k) => `${k}:${k in this}:${Object.prototype.hasOwnProperty.call(this, k)}`).join(); },
    names() { return Object.getOwnPropertyNames(this).join(); },
    ctxkey() { return Object.keys(this).join() + "|" + typeof this.ctx + "|" + this.ctx.title; },
    sets() { const had = "mine" in this; this.mine = 1; return had + "|" + Object.keys(this).join(); },
    rest() { const { page, ...r } = this; return page.url + Object.keys(r).join(); },
    helper() { return c.getFilter("keys").call(this); },
  };
  for (const [n, f] of Object.entries(fns)) {
    c.addFilter(n, f);
    c.addNunjucksFilter(n + "N", f);
    c.addShortcode(n + "S", f);
    c.addPairedShortcode(n + "P", f);
  }
  c.addNunjucksAsyncFilter("keysA", function (v, cb) { cb(null, Object.keys(this).join() + "/" + forIn(this)); });
  c.addNunjucksAsyncShortcode("keysAS", async function () { return Object.keys(this).join() + "/" + forIn(this); });
  c.addPairedNunjucksAsyncShortcode("keysAP", async function () { return Object.keys(this).join() + "/" + forIn(this); });
  return { dir: { input: "src" } };
};
