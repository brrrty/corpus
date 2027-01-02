module.exports = function (c) {
  for (let i = 400; i > 0; i--) c.addTemplate("v" + String(i).padStart(3, "0") + ".md", "x".repeat(i % 7 * 500), {});
  return { dir: { input: "src" } };
};
