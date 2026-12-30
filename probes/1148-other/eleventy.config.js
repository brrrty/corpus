module.exports = (c) => {
  c.addFilter("uni", () => "early");
  c.on("eleventy.config", () => {
    c.addPassthroughCopy("copied.txt");
    c.ignores.add("ignored.njk");
    c.addPlugin((c) => { c.addFilter("uni", () => "late plugin"); c.addTransform("pt", (h) => h + "[plugin transform]"); });
    c.amendLibrary("md", (md) => { md.set({ typographer: true }); });
    c.addUrlTransform(() => "/changed/");
    c.addTemplate("virtual.njk", "virtual");
    c.addExtension("foo", { compile: (s) => () => "foo " + s });
    c.addTemplateFormats("foo");
    c.addBundle("late");
    c.setLiquidOptions({ outputDelimiterLeft: "[[" });
    c.setNunjucksEnvironmentOptions({ autoescape: false });
    c.addDataExtension("txt2", (s) => s);
    c.addWatchTarget("x");
    c.addJavaScriptFunction("zz", () => 1);
  });
};
