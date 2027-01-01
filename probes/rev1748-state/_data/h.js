let n = 0, m = 0, k = 0, cache = null;
const wait = () => new Promise((r) => setTimeout(r, 5));
module.exports = {
  bump: async () => { await null; n++; }, n: () => n,
  bumpLate: async () => { await wait(); m++; }, m: () => m,
  bumpNow: async () => { k++; }, k: () => k,
  load: async () => { if (!cache) { await wait(); cache = "loaded"; } return cache; }, cached: () => cache || "none",
  tag: async (o) => { await null; o.x = 1; },
};
