// Reads the other pages' key before anything waits.
module.exports = {
  early: (data) => data.title + "!",
  graph: (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph, Object.keys(v.data).slice(-6), Object.entries({ ...v.data }).filter(([k]) => k === "graph" || k === "late").map(([, x]) => x)])),
  late: (data) => (data.collections.note || []).length,
};
