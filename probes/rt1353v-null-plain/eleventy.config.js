module.exports = (c) => {
  c.addTransform("t", function (content) { return `[${typeof content} ${content}]`; });
  return { dir: { input: "src" } };
};
