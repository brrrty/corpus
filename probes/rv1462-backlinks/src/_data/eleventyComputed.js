const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: (d)=>{ const n=d.collections.note||[]; return JSON.stringify(n.filter((v)=>!v.data.graph).map((v)=>v.data.title)); } };
