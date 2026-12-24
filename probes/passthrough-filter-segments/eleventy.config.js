module.exports = (c) => {
  c.addPassthroughCopy("src/m", { filter: "**/*[!0-9]*.jpg" });
  c.addPassthroughCopy("src/n", { filter: "?.txt" });
  c.addPassthroughCopy("src/d", { filter: "a//*.txt" });
  return { dir: { input: "src" } };
};
