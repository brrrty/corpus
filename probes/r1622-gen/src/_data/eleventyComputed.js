module.exports = {
  first: (data) => (data.collections.note || []).length, graph: async (data) => { data.first; let s = ''; for await (const v of (data.collections.note || [])) s += v.data.title + Object.keys(v.data).length; return s; },
};
