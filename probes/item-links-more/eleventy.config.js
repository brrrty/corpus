module.exports = function (c) {
  let kept, keptData, map = new Map(), calls = 0;
  c.addCollection("a", (col) => {
    kept = col.getFilteredByGlob("src/p/*.md");
    keptData = kept.map((p) => p.data);
    kept.forEach((p, i) => { p.data.nextPost = kept[i + 1]; p.data.title = p.data.title + "!"; map.set(p, i); });
    return kept;
  });
  c.addCollection("b", (col) => {
    const l = col.getFilteredByGlob("src/p/*.md").reverse();
    l.forEach((p, i) => { p.data.nextPost = l[i + 1]; p.data.related = { items: l.slice(0, i), count: i }; });
    return l;
  });
  c.addCollection("c", (col) => {
    col.getFilteredByGlob("src/p/*.md").forEach((p) => { p.data.related.count += 10; p.data.related.items.push(p); });
    return [kept[0].data.nextPost, kept[1]].filter(Boolean);
  });
  c.addFilter("pos", (p) => (p ? kept.indexOf(p) : "none"));
  c.addFilter("mpos", (p) => (p ? map.get(p) : "none"));
  c.addFilter("dpos", (d) => keptData.indexOf(d));
  c.addFilter("ktitle", (i) => kept[i].data.title + kept[i].data.related.count + (kept[i].data.nextPost ? kept[i].data.nextPost.data.title : "-"));
  c.addFilter("keptOf", (i) => kept[i]);
  c.addFilter("relkeys", (p) => Object.keys(p.data).filter((k) => /title|next|related|comp/.test(k)).join());
  c.addShortcode("own", function () { return kept.findIndex((p) => p.url === this.page.url) + ":" + (this.ctx && this.ctx.nextPost ? kept.indexOf(this.ctx.nextPost) : "-"); });
  return { dir: { input: "src" } };
};
