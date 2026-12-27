module.exports = (c) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug[1] === '1') { const { content } = await all.find((p) => p.data === on(slug)).template.read(); if (slug === 'a1') await null; (on('a1').seen ??= []).push(slug); } if (slug === 'b2') { await null; await null; await null; await null; (on('a1').seen ??= []).push(slug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
