module.exports = (c) => {
  c.addCollection("mine", (api) => {
    const all = api.getAll();
    for (const p of all) if (p.fileSlug === "b1") { p.data.layout = "two.njk"; p.data.s = new Set(["x"]); }
    return all;
  });
  return { dir: { input: "src" } };
};
