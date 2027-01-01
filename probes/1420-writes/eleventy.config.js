module.exports = function (c) {
  c.addFilter("push", function (x) { this.context.environments.nums.list.push(x); return ""; });
  c.addFilter("sorted", function () { return this.context.environments.collections.post.sort((a, b) => a.data.rank - b.data.rank).map((p) => p.data.rank).join(); });
};
