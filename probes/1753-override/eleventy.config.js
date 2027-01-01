module.exports = (c) => {
  c.addBundle("css");
  c.addShortcode("css", () => "mine");
  c.addBundle("css");
  c.addPairedShortcode("js", () => "mine");
  c.addBundle("js");
  c.addBundle("html");
  c.addJavaScriptFunction("html", () => "mine");
  c.addBundle("slug");
};
