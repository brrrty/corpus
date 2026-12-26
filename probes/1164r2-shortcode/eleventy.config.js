const seen = {};
module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("show", (l) => l.join());
  c.addShortcode("srt", (l) => l.sort((a, b) => b.data.rank - a.data.rank).map((p) => p.data.title).join()); c.addPairedShortcode("ps", (t, l) => l.reverse().length + t);
  return { dir: { input: "src" } };
};
