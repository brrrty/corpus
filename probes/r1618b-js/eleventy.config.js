const kept = ["a", "b"];
module.exports = (c) => {
  c.addFilter("kept", () => kept);
  c.addShortcode("flip", () => { kept.reverse(); return "flipped"; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
