module.exports = (c) => {
  const util = require("node:util");
  c.addFilter("same", (o) => o);
  c.addFilter("iso", (o) => o.data.settings.iso);
  c.addFilter("spread", (o) => ({ ...o.data.settings.iso }));
  c.addFilter("clone", (o) => structuredClone(o));
  c.addFilter("entries", (o) => Object.entries(o.data.settings.iso).join("/"));
  c.addFilter("values", (o) => Object.values(o.data.settings.iso).join("/"));
  c.addFilter("inspect", (o) => util.inspect(o, { depth: 9 }));
  c.addFilter("desc", (o) => String(Object.getOwnPropertyDescriptor(o.data.settings.iso, "number")?.value));
  c.addFilter("descs", (o) => JSON.stringify(Object.getOwnPropertyDescriptors(o.data.settings.iso)));
  c.addFilter("count", (o) => Object.keys(o.data.settings.iso).length);
  c.addFilter("forin", (o) => { let s = ""; for (const k in o.data.settings.iso) s += k; return s; });
  c.addFilter("trycatch", (o) => { try { return "v" + o.data.settings.iso.number; } catch { return "none"; } });
  c.addFilter("assign", (o) => JSON.stringify(Object.assign({}, o.data.settings.iso)));
  c.addFilter("wrap", (o) => ({ inner: o, list: [o.data.settings] }));
  c.addFilter("getnum", (x) => x.number);
  c.addFilter("isEqual", (o) => util.isDeepStrictEqual(o.data.settings.iso, { slug: "iso-100", readable: "100" }));
  c.addAsyncFilter("later", async (o) => { await 1; return o.data.settings.iso.number; });
  c.addShortcode("sc", (o) => `${o.data.settings.iso.number}`);
  c.addPairedShortcode("psc", (x, o) => `${x}${o.data.settings.iso.number}`);
  c.addFilter("each", (l) => l.map((p) => p.data.origin.data.settings.iso.number).join());
  c.addFilter("eachkeys", (l) => l.map((p) => Object.keys(p.data.origin.data.settings.iso)).join());

  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); const p = l[0];
    p.data.origin.data.settings.iso.number = 3; p.data.site.meta.extra = 7;
    p.fn = () => 1;
    return l;
  });
  return { dir: { input: "src" }, markdownTemplateEngine: false };
};
