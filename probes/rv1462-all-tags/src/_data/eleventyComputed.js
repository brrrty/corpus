const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: (d)=>JSON.stringify((d.collections.all||[]).map((v)=>[v.url,v.data.graph ?? null])) };
