const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports={graph:(d)=>{ const r=see(d); for (const v of d.collections.note||[]) v.data.graph=d.title; return r; }};
