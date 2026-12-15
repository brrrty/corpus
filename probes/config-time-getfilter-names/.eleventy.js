module.exports = function (c) {
  const names = ["url", "slug", "slugify", "log", "getCollectionItemIndex", "getCollectionItem", "getPreviousCollectionItem", "getNextCollectionItem", "inputPathToUrl", "renderTransforms", "nope"];
  const types = names.map((n) => n + "=" + typeof c.getFilter(n)).join(" ");
  console.log("config-time getFilter types: " + types);
  const early = c.getFilter("url");
  c.addFilter("url", function (p) { return "custom:" + p; });
  c.addFilter("probe", function (p) {
    return "types: " + types + "\nearly url after override: " + (typeof early === "function" ? early(p) : typeof early) + "\nlate url: " + c.getFilter("url")(p);
  });
  return { dir: { input: "src" }, pathPrefix: "/pre/" };
};
