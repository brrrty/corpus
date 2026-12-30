const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: (data) => ({ then(f) { Promise.resolve().then(() => f(see(data))); } }) };
