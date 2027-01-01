module.exports = function (c) {
  c.addFilter("t", function (s) { return s + this.context.environments.title; });
  c.addFilter("d", function (k) { const { environments: e } = this.context; return String(e[k]); });
  c.addFilter("posts", function () { return this.context.environments.collections.post.map((p) => p.data.title + p.url).join(); });
  c.addFilter("bodies", function () { return this.context.environments.collections.post.map((p) => p.templateContent).join("|"); });
  c.addFilter("pg", function () { const p = this.context.environments.pagination; return p.pageNumber + "/" + p.pages.length + p.items.join(); });
  c.addFilter("has", function (k) { return [k in this.context.environments, "environments" in this.context, "context" in this].join(); });
  c.addFilter("dt", function () { return this.context.environments.when.toISOString() + this.context.environments.page.date.toISOString(); });
};
