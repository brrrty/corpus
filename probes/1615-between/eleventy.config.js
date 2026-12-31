module.exports = (c) => {
  let kept = [];
  const fails = (name, set) => c.addCollection(name, (api) => {
    const p = api.getFilteredByTag("post")[0];
    set(p);
    p.fn = () => 1;
    return [];
  });
  fails("a", (p) => { p.data.first = 1; });
  c.addCollection("b", (api) => { kept = api.getFilteredByTag("post"); return [kept.length]; });
  fails("c", (p) => { p.data.second = 2; });
  fails("d", (p) => { p.data.meta.n = 3; });
  c.addFilter("kept", (x, key) => String(kept[0].data[key]));
  c.addFilter("keptN", () => String(kept[0].data.meta.n));
  c.addFilter("keptAgain", () => kept);
  return { dir: { input: "src" } };
};
