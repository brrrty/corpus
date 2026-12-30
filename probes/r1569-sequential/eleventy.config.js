module.exports = function (c) {
  let map; c.setEventEmitterMode("sequential");
  const log = [];
  c.on("eleventy.contentMap", async (m) => { log.push("a1"); await null; await new Promise((r) => setTimeout(r, 20)); m.extra = Object.keys(m.urlToInputPath).length; log.push("a2"); });
  c.on("eleventy.contentMap", (m) => { log.push("b"); delete m.urlToInputPath["/b/"]; map = m; });
  c.on("eleventy.before", () => log.push("before"));
  c.addTransform("t", function (s) { return s + "|" + map.extra + "|" + log.join(); });
  c.addShortcode("sc", () => Object.keys(map.urlToInputPath).join());
  return { dir: { input: "src" } };
};
