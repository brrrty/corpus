module.exports = function (c) {
  c.addPassthroughCopy("google.html");
  c.addTransform("mark", async (content) => "TEMPLATE " + content);
};
