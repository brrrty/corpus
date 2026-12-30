module.exports = function (c) {
  const l = ["x"]; c.addGlobalData("l", l);
  c.on("eleventy.contentMap", () => { setTimeout(() => l.push("new"), 0); });
  c.addFilter("wait", async (x) => { await new Promise((r) => setTimeout(r, 30)); return x; });
  return { dir: { input: "src" } };
};
