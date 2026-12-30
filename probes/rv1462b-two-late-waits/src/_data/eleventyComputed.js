module.exports={graph: async (d)=>{ const o=[]; for (let i=0;i<4;i++){ o.push((d.collections.note||[]).map((v)=>v.data.graph === '')); await null; } return JSON.stringify(o); }};
