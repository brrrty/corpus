module.exports = (c) => {
  c.addFilter("years", (list) => list.map((p) => `${p.fileSlug}:${p.year}`).join(","));
  c.addFilter("keysOf", (p) => Object.keys(p).filter((k) => ["year", "n", "none", "7", "outputPath"].includes(k)).join(","));
  c.addFilter("typeOf", (v) => `${typeof v}/${v instanceof Date}/${Array.isArray(v)}`);
  c.addShortcode("lab", (p) => `<${p.label}>`);
  c.addCollection("one", (api) => {
    const shared = { hits: 0 };
    const list = api.getFilteredByTag("post");
    list.forEach((p, i) => {
      p.year = p.date.getUTCFullYear();
      p.label = "L" + i;
      p.n = (p.n || 0) + 1;
      p.none = undefined;
      p.nil = null;
      p.on = i === 0;
      p.when = new Date(Date.UTC(2001, i, 1));
      p.shared = shared;
      p.size = 5;
      p.first = "F";
      p.title = "T" + i;
      p[7] = "seven";
      p.info = p.page;
      p.tagList = p.data.tags;
    });
    return list;
  });
  c.addCollection("two", (api) => {
    const list = api.getFilteredByTag("post");
    list.forEach((p, i) => { p.n++; p.data.next = list[i + 1]; });
    return list.map((p) => ({ post: p, y: p.year }));
  });
  c.addCollection("every", (api) => {
    const list = api.getFilteredByGlob("src/**/*.*");
    for (const p of list) p.seen = (p.seen || 0) + 1;
    return list;
  });
  c.addCollection("idx", (api) => { api.getAll().forEach((p, i) => { p.idx = i; }); return []; });
  c.addCollection("byYear", (api) => {
    const o = {};
    for (const p of api.getFilteredByTag("post")) (o[p.year] ??= []).push(p);
    return o;
  });
  return { dir: { input: "src" } };
};
