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
    const had = (on(slug).seen ?? []).length > 0; await null; if (slug[0] === "b") for (const s of ["b1","b2","b3","b4"]) if (s !== slug) add(s); return had;
    return 1;
  });
  return { dir: { input: "src" } };
};
