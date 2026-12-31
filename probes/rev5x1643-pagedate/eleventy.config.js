module.exports = (c) => {
  let prev;
  c.addGlobalData("eleventyComputed.a", () => (d) => { if (prev) prev.setUTCFullYear(1990); prev = d.page.date; return prev; });
  return { dir: { input: "src" } };
};
