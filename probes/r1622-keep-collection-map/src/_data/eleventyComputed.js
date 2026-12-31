module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => { data.first; for (const v of (data.collections.note || [])) (globalThis.M ||= new Map()).set(data.title + v.url, v.data.first); return data.title; },
};
