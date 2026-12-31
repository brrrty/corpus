module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => { data.first; globalThis.K = (globalThis.K || '') + (data.collections.note || []).map((v) => v.data.first).join('-') + ';'; return data.title; },
};
