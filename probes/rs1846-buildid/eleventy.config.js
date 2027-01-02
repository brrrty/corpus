module.exports = (c) => {
  let id;
  c.on("eleventy.before", () => { Math.random(); });
  c.addGlobalData("buildId", () => (id = Math.random().toString(36).slice(2)));
  c.addFilter("bust", (s) => s + "?v=" + id);
  return { dir: { input: "src" } };
};
