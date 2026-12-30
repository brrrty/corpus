let m;
const mk=async (n)=>{ await null; return JSON.stringify(n.map((v)=>v.data.graph === '')); };
module.exports={graph: (d)=>{ const n=d.collections.note; if(!n) return ''; return m ??= mk(n); }};
