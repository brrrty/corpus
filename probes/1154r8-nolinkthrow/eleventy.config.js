module.exports = function (c) {
  c.addFilter("bad", () => { throw new Error("bad filter"); });
  return { dir: { input: "src" } };
};
