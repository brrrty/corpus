module.exports = (c) => {
  let ev, tc;
  c.setTemplateFormats(["njk", "foo"]);
  c.addExtension("foo", { compile() { const { pathPrefix, dir } = this.config; return () => `${pathPrefix} ${dir.output}`; } });
  c.on("eleventy.config", (t) => { tc = t; c.pathPrefix = "/sub/"; c.dir = { input: "x", output: "y" }; });
  c.on("eleventy.before", ({ dir }) => { ev = dir.output; });
  c.addFilter("said", () => [c.pathPrefix, tc && tc.getPathPrefix ? tc.getPathPrefix() : "none", c.dir.output, ev].join(" "));
};
