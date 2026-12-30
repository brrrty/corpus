const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports={graph:(d)=>{ for (const v of d.collections.note||[]) if (v.data.graph==='') v.data.seen=(v.data.seen||0)+1; return JSON.stringify((d.collections.note||[]).map((v)=>v.data.seen ?? null)); }};
