module.exports = (c) => {
  
  c.addFilter("plain", (x) => x);
  c.addAsyncFilter("slow", async (x) => x);
  c.addAsyncShortcode("asc", async (x) => String(x));
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    if (slug === "list") return 0;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    const add = (s) => { (on(s).seen ??= []).push(slug); };
    const steps = async (n) => { for (let i = 0; i < n; i++) await null; };
    if (slug === "b2") return data.seen ? "has backlinks" : "no backlinks"; const me = all.find((p) => p.url === data.page.url); const { content } = await me.template.read(); if (slug[0] === "b" && content) add("b2"); return 1;
    return 1;
  });
  return { dir: { input: "src" } };
};
