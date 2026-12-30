// The second function copies the other pages' data and leaves out the key the first one sets.
const others = (data) => (data.collections.note || []).map((v) => [v.url, Object.entries(v.data).filter(([k]) => k === "title")]);
module.exports = {
  first: async (data) => (data.collections.note || []).length,
  graph: (data) => data.first + JSON.stringify(others(data)),
};
