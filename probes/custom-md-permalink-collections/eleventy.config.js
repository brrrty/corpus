module.exports = function (eleventyConfig) {
  const info = (d) => {
    const c = d.collections;
    const keys = c && typeof c === "object" ? Object.keys(c).join("+") : "na";
    const all = c && Array.isArray(c.all) ? "all" + c.all.length : "noall";
    return [typeof c, c ? "truthy" : "falsy", "collections" in d ? "in" : "notin", keys || "nokeys", all].join("-");
  };
  eleventyConfig.addExtension("vto", {
    key: "vto",
    compile: (c) => (d) => (c.startsWith("/") ? c.replace(".html", "-" + info(d) + ".html") : c),
  });
  return { markdownTemplateEngine: "vto", dir: { input: "src" } };
};
