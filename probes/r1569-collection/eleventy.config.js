module.exports = function (c) {
  let map;
  let kept;
  c.addCollection("mine", (api) => (kept = api.getAll().map((p) => ({ url: p.url, from: "none" }))));
  c.on("eleventy.contentMap", (m) => { for (const k of kept) k.from = m.urlToInputPath[k.url].inputPath; });
  return { dir: { input: "src" } };
};
