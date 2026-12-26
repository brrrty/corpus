module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    const me = (data.collections.post ?? []).find((p) => p.url === data.page.url);
    if (me) { me.data.title = 'set'; me.data.extra = [data.title]; me.data.extra.push('y'); }
    if (data.collections.post) data.direct = data.title + (data.extra ?? []).length;
    return data.title;
  });
  return { dir: { input: "src" } };
};
