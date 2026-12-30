module.exports={graph: async (d)=>{ await null; const r=JSON.stringify((d.collections.note||[]).map((v)=>v.data.graph === '')); return d.title==='b' ? Promise.resolve(r) : r; }};
