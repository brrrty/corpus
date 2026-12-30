const see = (data) => JSON.stringify((data.collections.note || []).map((v) => [v.url, typeof v.data.graph, v.data.graph ?? null]));
module.exports = { graph: (d)=>JSON.stringify((d.collections.note||[]).map((v)=>['graph' in v.data,Object.hasOwn(v.data,'graph'),Object.keys(v.data).includes('graph'),v.data.graph==='']))  };
