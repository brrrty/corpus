let m;
const mk=async (n)=>{ await null; return n.length; };
module.exports={graph: async (d)=>{ const n=d.collections.note; if(!n) return ''; const k = await (m ??= mk(n)); return k+JSON.stringify(n.map((v)=>v.data.graph === '')); }};
