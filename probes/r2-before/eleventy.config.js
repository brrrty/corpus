module.exports = function (c) {
  const l = ["x"]; c.addGlobalData("l", l); c.addFilter("add", (x) => { l.push("f"); return x; });
  c.on("eleventy.contentMap", () => { l.push("new"); l.pop(); });
  return { dir: { input: "src" } };
};
