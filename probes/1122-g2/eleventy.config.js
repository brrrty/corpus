module.exports = (c) => {
  let kept;
  c.addFilter("byRank", (l) => { kept = l; return l.sort((a, b) => b.data.rank - a.data.rank).map((p) => p.data.title).join(); });
  c.addFilter("kept", () => (kept ? kept.map((p) => p.data.title).join() : "none"));
  return { dir: { input: "src" } };
};
