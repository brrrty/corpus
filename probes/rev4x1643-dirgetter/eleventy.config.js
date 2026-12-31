module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addFilter("f", (v) => "[" + v.data.a + "]");
  c.addGlobalData("eleventyComputed.a2", () => (d) => { const k = require("./kept.js"); k.list.push(d.page.fileSlug); return k.list; });
  return { dir: { input: "src" } };
};
