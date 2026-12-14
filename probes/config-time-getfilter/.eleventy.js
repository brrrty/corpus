module.exports = function (c) {
  const early = c.getFilter("url");
  console.log("PROBE config-time getFilter(url): " + typeof early + (typeof early === "function" ? " -> " + early("/a/") : ""));
  c.addFilter("late", function (p) { return "early:" + (typeof early === "function" ? early(p) : typeof early) + " late:" + c.getFilter("url")(p); });
  return { dir: { input: "src", output: "_site" }, pathPrefix: "/pre/" };
};
