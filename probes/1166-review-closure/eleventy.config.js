module.exports = (c) => {
  const seen = new Map();
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) { if (!seen.has(p.url)) seen.set(p.url, []); seen.get(p.url).push(data.page.fileSlug); p.data.back = seen.get(p.url); }
    return 1;
  });
  return { dir: { input: "src" } };
};
