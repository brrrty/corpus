module.exports={graph:(d)=>JSON.stringify((d.collections.note||[]).map((v)=>[typeof v.data.meta, (v.data.meta||{}).x === undefined, v.data.graph])), meta:{x:(d)=>(d.collections.note||[]).length}};
