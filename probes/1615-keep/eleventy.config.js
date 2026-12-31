module.exports = (c) => {
  c.addCollection("isos", (api) => {
    const iso = api.getFilteredByTag("post")[0].data.origin.data.settings.iso;
    iso.number = 2;
    return [iso, () => 1];
  });
  const lists = {};
  const listed = (api, name) => (lists[name] ??= api.getFilteredByGlob("src/p/*.md").sort((a, b) => a.date - b.date));
  c.addCollection("posts", (api) => listed(api, "p"));
  c.addCollection("again", (api) => listed(api, "p"));
  const trails = {};
  c.addFilter("trail", (list, url) => {
    const known = trails[url];
    if (known !== undefined) return known;
    trails[url] = list.filter((p) => p.page.url !== url).sort((a, b) => a.url.length - b.url.length);
    return trails[url];
  });
  c.addFilter("numbers", (list, url) => trails[url].map((p) => p.data.origin.data.settings.iso.number).join());
  return { dir: { input: "src" } };
};
