module.exports = (c) => {
  let n = 0;
  c.addGlobalData("eleventyComputed.b", () => (d) => d.page.fileSlug + n++);
  return { dir: { input: "src" } };
};
