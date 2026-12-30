const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: (d)=>{ const r=see(d); return d.title==='b'?undefined:r; } };
