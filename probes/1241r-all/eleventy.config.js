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
    if (slug === "b1") { await Promise.all([steps(3), steps(1)]); add("a1"); } if (slug === "b2") { await steps(4); add("a1"); } if (slug === "b3") { await Promise.all([1, 2]); add("a1"); }
    return 1;
  });
  return { dir: { input: "src" } };
};
