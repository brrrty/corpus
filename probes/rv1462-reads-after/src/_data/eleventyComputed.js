const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports={first:(d)=>JSON.stringify((d.collections.note||[]).map((v)=>v.data.graph ?? null)), graph:(d)=>(d.collections.note||[]).length+d.title};
