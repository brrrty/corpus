module.exports = (c) => {
  c.addFilter("later", async (s) => s + "!");
  return { dir: { input: "src" } };
};
