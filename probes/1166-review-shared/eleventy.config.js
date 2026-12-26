module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    const l = data.collections.post ?? [];
    if (l.length) { if (!l[0].data.back) { const s = []; for (const p of l) p.data.back = s; } l[1].data.back.push(data.page.fileSlug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
