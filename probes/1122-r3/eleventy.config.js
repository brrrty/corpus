module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addExtension("tt", { compile: () => (data) => data.collections.post.reverse().map((p) => p.data.title).join() });
  return { dir: { input: "src" } };
};
