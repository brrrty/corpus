module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => data.title === 'a' ? data.first + JSON.stringify((data.collections.note || []).map((v) => v.data.first !== '')) : data.first,
};
