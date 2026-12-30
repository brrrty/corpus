module.exports = function (c) {
  const k = []; c.addGlobalData("tags2", ["x"]); c.addGlobalData("eleventyComputed.t", () => (d) => { k.push(d.tags2); return "t"; });
  c.on("eleventy.contentMap", () => { k[0].push("new"); });
  return { dir: { input: "src" } };
};
