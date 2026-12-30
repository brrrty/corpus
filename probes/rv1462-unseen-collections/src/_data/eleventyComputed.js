const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports={graph:(d)=>{ if (d.title==='a'||d.title==='b'||d.title==='c') return see(d); return 'n'; }};
