const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports={graph:(d)=>{ if (d.page && d.page.url && d.title==='b') return see(d); return 'n'+(d.collections.note||[]).length; }};
