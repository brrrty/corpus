module.exports = (c) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await sleep(({a1:5,a2:40,b1:80,b2:120})[s]); list.push(s); return [...list];
  });
  return { dir: { input: "src" } };
};
