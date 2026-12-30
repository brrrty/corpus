const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: async (data) => { await null; return see(data); } };
