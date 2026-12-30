module.exports = function (c) {
  const k = []; c.addGlobalData("eleventyComputed.t", () => (d) => { k.push(d); return "t"; });
  c.on("eleventy.contentMap", () => { for (const d of k) d.title = "new"; });
  return { dir: { input: "src" } };
};
