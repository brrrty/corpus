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
    if (slug[0] === "b" && slug !== "b2") { await null; await null; add("b2"); return 1; } if (slug === "b2") { await null; return on("b2").seen ? "had" : "none"; }
    return 1;
  });
  return { dir: { input: "src" } };
};
