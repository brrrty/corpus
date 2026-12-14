module.exports = function (c) {
  c.addFilter("thisHas", function () {
    return "this.getFilter:" + ("getFilter" in (this || {}));
  });
  c.addFilter("viaConfig", function (p) {
    return "config.getFilter:" + ("getFilter" in c) + " pathPrefix:" + typeof c.pathPrefix + " url:" + c.getFilter("url")(p);
  });
  return { dir: { input: "src", output: "_site" }, pathPrefix: "/pre/" };
};
