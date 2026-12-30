const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: async (d)=>{ await null; return JSON.stringify((d.collections.note||[]).map((v)=>({...v.data})).map((x)=>[x.title,x.graph])); } };
