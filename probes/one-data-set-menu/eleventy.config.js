module.exports = function (c) {
  c.addCollection("menu", (api) => api.getAll().filter((i) => i.data.nav === "main"));
  return { dir: { input: "src" } };
};
