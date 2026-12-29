module.exports = (c) => {
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await null; return s[0] === "a" ? "x".repeat(300000) : s;
  });
  return { dir: { input: "src" } };
};
