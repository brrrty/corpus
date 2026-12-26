module.exports = function (c) {
  c.addFilter("same", (s) => s);
  c.addFilter("wrap", (s) => [s]);
  c.addShortcode("sc", (s) => "(" + s + ")");
  return { dir: { input: "src" } };
};
