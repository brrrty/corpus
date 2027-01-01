module.exports = function (c) {
  c.addPassthroughCopy("admin");
  c.addTransform("mark", async (content) => "TEMPLATE " + content);
};
