const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.meta && v.data.meta.graph, v.data.meta && v.data.meta.graph ?? null]));
module.exports={meta:{graph:see}, graph:(d)=>JSON.stringify(d.meta)};
