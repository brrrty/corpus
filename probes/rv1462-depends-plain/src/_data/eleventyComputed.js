const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports={early:(d)=>d.title+'!', graph:(d)=>d.early+see(d)};
