module.exports = function (c) {
  let map;
  let kept;
  c.addCollection("mine", (api) => (kept = api.getAll().map((p) => ({ url: p.url, from: "none" }))));
  c.addFilter("touch", (u) => { for (const k of kept) k.from = u; return ""; });
  return { dir: { input: "src" } };
};
