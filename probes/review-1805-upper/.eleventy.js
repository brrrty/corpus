module.exports = function (c) {
  c.addTemplate("Y.CSS", "virtual{}", {});
  return { templateFormats: ["md", "css"], dir: { input: "src" } };
};
