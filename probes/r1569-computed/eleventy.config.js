module.exports = function (c) {
  let map;
  const kept = {};
  c.addGlobalData("eleventyComputed.links", () => (data) => (kept[data.page.url] = { to: ["none"] }));
  c.on("eleventy.contentMap", (m) => { for (const u in m.urlToInputPath) if (kept[u]) kept[u].to.push(m.urlToInputPath[u].inputPath); });
  return { dir: { input: "src" } };
};
