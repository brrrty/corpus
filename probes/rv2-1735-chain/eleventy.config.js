module.exports = function (c) {
  c.addCollection("reads", (a) => {
    const list = a.getFilteredByGlob("posts/*.md").map((p) => ({ name: p.fileSlug, post: p }));
    list.want = [list[0]];
    list.started = list.slice(1);
    list.total = 2;
    list.byYear = { y2024: [list[1]], y2023: [] };
    return list;
  });
  c.addCollection("pages", (a) => {
    const l = a.getFilteredByGlob("posts/*.md");
    l.featured = l.filter((p) => p.data.star);
    l.label = "All <b>";
    l.size = 9; l.first = "own"; l.entries = ["e"];
    return l;
  });
  c.addCollection("two", async (a) => { const out = ["a", "b"].map((g) => { const items = a.getFilteredByGlob("posts/" + g + ".md"); items.total = items.length; return { g, items }; }); out.sum = 5; return out; });
}
