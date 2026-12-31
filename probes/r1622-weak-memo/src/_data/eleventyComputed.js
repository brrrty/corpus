const memo = new WeakMap();
module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => { data.first; const l = (data.collections.note || []); if (!memo.has(l)) memo.set(l, l.map((v) => v.data.first).filter(Boolean).length); return data.title + memo.get(l); },
};
