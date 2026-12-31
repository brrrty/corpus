module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => { data.first; return (data.collections.note || []).map((v) => ({ ...v.data, collections: 0, graph: 0, page: 0 })); },
};
