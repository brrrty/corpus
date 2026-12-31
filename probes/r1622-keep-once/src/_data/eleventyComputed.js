module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => { data.first; globalThis.O ??= (data.collections.note || []).map((v) => v.data.first).join('-'); return data.title; },
};
