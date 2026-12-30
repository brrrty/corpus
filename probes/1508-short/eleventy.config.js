module.exports = (c) => {
  c.addCollection("tied", (api) => { for (const p of api.getFilteredByTag("post")) p.fn = () => 1; return [1]; });
  let m;
  const posts = (api) => m ??= api.getFilteredByTag("post");
  c.addCollection("a", (api) => posts(api));
  c.addCollection("b", (api) => posts(api).map((p) => p.url).sort());
  return { dir: { input: "src" } };
};
