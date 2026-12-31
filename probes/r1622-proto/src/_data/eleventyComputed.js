module.exports = {
  first: (data) => (data.collections.note || []).length, graph: (data) => { data.first; return (data.collections.note || []).map((v) => { const o = Object.create({ f: v.data.first }); o.t = 1; return o; }); },
};
