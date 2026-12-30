const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports={graph:(d)=>JSON.stringify((d.collections.note||[]).map((v)=>[v.data.graph,v.data.permalink ?? null,v.data.page.url]))};
