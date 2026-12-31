module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => data.first + JSON.stringify((data.collections.note || []).map((v) => Object.keys(v.data).slice(-4))),
};
