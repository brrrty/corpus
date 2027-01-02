module.exports = (c) => {
  let id;
  c.on("eleventy.before", () => { const started = new Date(); });
  c.addGlobalData("buildId", () => (id = Date.now()));
  c.addFilter("bust", (s) => s + "?v=" + id);
  return { dir: { input: "src" } };
};
