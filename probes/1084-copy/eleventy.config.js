module.exports = function (c) {
  const url = (t) => t.page.url;
  const forIn = (t) => { const k = []; for (const x in t) k.push(x); return k.join(); };
  const fns = {
    keys() { return Object.keys(this).join(); },
    forin() { return forIn(this); },
    spread() { return Object.keys({ ...this }).join(); },
    copy() { return "page" in this ? url({ ...this }) : "none"; },
    assign() { const o = Object.assign({}, this); return Object.keys(o).join() + (o.page ? o.page.url : ""); },
    types() { return ["env", "ctx", "blocks", "exported", "page", "eleventy"].map((k) => typeof this[k] + (k in this)).join(); },
    truthy() { return [!!this.env, this.env === this.env, Array.isArray(this.exported)].join(); },
  };
  for (const [n, f] of Object.entries(fns)) {
    c.addNunjucksFilter(n, f);
    c.addNunjucksShortcode(n + "S", f);
    c.addPairedNunjucksShortcode(n + "P", f);
  }
  c.addNunjucksAsyncFilter("keysA", function (v, cb) { cb(null, Object.keys(this).join()); });
  c.addNunjucksAsyncShortcode("keysAS", async function () { return Object.keys(this).join(); });
  return { dir: { input: "src" } };
};
