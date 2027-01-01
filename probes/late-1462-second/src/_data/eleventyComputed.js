// The second key finds the first of the pages before it.
module.exports = {
  first: (data) => (data.collections.note || []).length,
  graph: (data) => data.first + JSON.stringify((data.collections.note || []).map((v) => [v.url, v.data.first, v.data.graph])),
};
