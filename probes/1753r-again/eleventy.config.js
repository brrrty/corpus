module.exports = (c) => {
  c.addBundle("css");
  c.addFilter("css", (x) => "filter" + x);
  c.addPlugin((c2) => { c2.addBundle("css"); c2.addShortcode("js", () => "plugin"); });
  c.addBundle("js");
  c.addBundle("html");
  c.addShortcode("html", () => "mine");
  c.addShortcode("getBundle", (n) => "own " + n);
};
