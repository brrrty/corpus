module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addGlobalData("eleventyComputed.b", () => (d) => d.page.fileSlug === "a2" ? undefined : "x" + d.page.fileSlug);
  return { dir: { input: "src" } };
};
