module.exports = function (c) {
  const seen = [];
  c.addFilter("note", (x) => { seen.push(x); return x; });
  c.addFilter("seen", () => seen.join("+"));
  return { dir: { input: "src" } };
};
