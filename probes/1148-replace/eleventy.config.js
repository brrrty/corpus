module.exports = (c) => {
  const add = (w) => {
    c.addFilter("uni", (x) => w);
    c.addAsyncFilter && c.addAsyncFilter("asy", async (x) => w);
    c.addNunjucksFilter("njkf", (x) => w);
    c.addLiquidFilter("lqf", (x) => w);
    c.addJavaScriptFunction && c.addJavaScriptFunction("jsf", (x) => w);
    c.addShortcode("sc", () => w);
    c.addPairedShortcode("pair", () => w);
    c.addNunjucksGlobal && c.addNunjucksGlobal("glob", w);
    c.addGlobalData("gdata", w);
    c.addLayoutAlias("al", w + ".njk");
    c.addTransform("t-" + w, function (h) { return h + "[transform " + w + "]"; });
    c.addPreprocessor && c.addPreprocessor("p-" + w, "njk", (d, t) => t.replace("PRE", "PRE " + w));
    c.addLinter("l-" + w, () => console.log("linter " + w));
  };
  add("early");
  c.addCollection("base", (api) => [1]);
  c.on("eleventy.config", () => {
    add("late");
    c.addCollection("latecoll", (api) => [1, 2, 3]);
  });
  c.on("eleventy.extensionmap", () => {
    c.addTransform("t-map", (h) => h + "[transform map]");
    c.addCollection("mapcoll", (api) => [1, 2]);
  });
  c.on("eleventy.directories", () => {
    c.addTransform("t-dirs", (h) => h + "[transform dirs]");
    c.addCollection("dirscoll", (api) => [1]);
  });
};
