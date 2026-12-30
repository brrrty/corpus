module.exports = function (c) {
  const l = ["x"]; c.addTemplateFormats("foo"); c.addExtension("foo", { getData: () => ({ l, permalink: "/f/" }), getInstanceFromInputPath: () => ({}), compile: (t) => (d) => t.trim() + d.l.join() });
  c.on("eleventy.contentMap", () => { l.push("new"); });
  return { dir: { input: "src" } };
};
