module.exports={graph: async (d)=>{ for (let i=0;i<(d.title==='a'?3:0);i++) await null; return d.title+JSON.stringify((d.collections.note||[]).map((v)=>v.data.graph === '')); }};
