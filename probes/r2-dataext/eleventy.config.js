module.exports = function (c) {
  let k; c.addDataExtension("lst", (t) => (k = { l: t.trim().split(",") }));
  c.on("eleventy.contentMap", () => { k.l.push("new"); });
  return { dir: { input: "src" } };
};
