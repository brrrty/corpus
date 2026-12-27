module.exports = (c) => {

  c.addGlobalData("eleventyComputed.out", () => (data) => { const x = [data.x, data.y, data.z]; for (const p of data.collections.post ?? []) (p.data.back ??= []).push(data.page.fileSlug); return x.length; });
  return { dir: { input: "src" } };
};
