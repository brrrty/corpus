module.exports = function (c) {
  let n = 0;
  c.addFilter("countread", (p) => { const m = ++n; return p.templateContent + m; });
  return { dir: { input: "src" } };
};
