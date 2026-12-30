const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: async (data) => { await Promise.all((data.collections.note||[]).map((n) => n.template.read())); return see(data); } };
