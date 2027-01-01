module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  const N = require("nunjucks"); const env = new N.Environment(new N.FileSystemLoader("src/_includes")); env.addFilter("own", function () { this.n = (this.n || 0) + 1; return this.n; }); c.setLibrary("njk", env);
  return { dir: { input: "src" } };
};
