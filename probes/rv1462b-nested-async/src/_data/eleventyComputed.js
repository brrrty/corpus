const h=async (v)=>{ await null; return v.data.graph === ''; };
module.exports={graph: async (d)=>JSON.stringify(await Promise.all((d.collections.note||[]).map(h)))};
