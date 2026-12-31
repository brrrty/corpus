exports.data = { pagination: { data: "list", size: 1, alias: "x" }, list: ["a", "b"], permalink: (d) => `/${d.page.filePathStem.split("/")[1]}/z-${d.x}/` };
exports.render = function (d) {
  const out = [];
  const all = d.collections.enPosts;
  const line = (k, f) => { let v; try { v = f(); v = v && v.url; } catch (e) { v = "throws " + e.constructor.name; } out.push(`${k}: ${v}`); };
  const find = (u) => d.collections.all.find((i) => i.url === u);
  line("own", () => this.getCollectionItem(all));
  line("next", () => this.getNextCollectionItem(all));
  this.collections = d.collections;
  line("own-all", () => this.getCollectionItem(all));
  line("next-all", () => this.getNextCollectionItem(all));
  line("prev-all", () => this.getPreviousCollectionItem(all));
  for (const u of ["/en/p1/", "/fr/p2/", "/en/p3/", "/fr/renamed-fr/", "/plain/"]) for (const lang of [undefined, "en", "fr", "de"]) {
    line(`item ${u} ${lang}`, () => this.getNextCollectionItem(all, find(u), lang));
    line(`page ${u} ${lang}`, () => this.getPreviousCollectionItem(all, find(u).page, lang));
  }
  line("empty", () => this.getNextCollectionItem([]));
  line("nolist", () => this.getNextCollectionItem(undefined));
  this.collections = undefined;
  return out.join("\n");
};
