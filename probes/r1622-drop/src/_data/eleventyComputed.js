module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => data.first + JSON.stringify((data.collections.note || []).map((v) => Object.entries(v.data).filter(([k]) => k === 'title'))),
};
