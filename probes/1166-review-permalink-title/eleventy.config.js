module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) {
      if ((data.links ?? []).includes(Number(p.fileSlug.slice(1)))) (p.data.back ??= []).push(data.page.fileSlug);
    }
    return 1;
  });
  c.addGlobalData("eleventyComputed.t2", () => (data) => "x" + data.title);
  return { dir: { input: "src" } };
};
