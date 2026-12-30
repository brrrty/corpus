const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: (data) => { const r = see(data); return { then(f) { f(r); } }; } };
