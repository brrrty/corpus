module.exports = function (c) {
  c.addPassthroughCopy("admin/index.html");
  c.addTransform("mark", async (content) => "TEMPLATE " + content);
};
