// The usual shape: global data that the handler fills for the templates.
module.exports = function (c) {
  const other = new Map(); const byLang = { list: [] };
  c.addGlobalData("other", () => other);
  c.addGlobalData("byLang", byLang);
  c.on("eleventy.contentMap", ({ urlToInputPath }) => { for (const u of Object.keys(urlToInputPath).sort()) { other.set(u, urlToInputPath[u].inputPath); byLang.list.push(u); } });
  return { dir: { input: "src" } };
};
