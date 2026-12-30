const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: async (d)=>{ if (d.title==='b') for (let i=0;i<9;i++) await null; try { return see(d); } catch { return 'caught'; } } };
