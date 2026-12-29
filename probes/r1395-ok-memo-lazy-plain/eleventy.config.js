const memo={};
module.exports=c=>{c.addFilter("info",k=>(memo[k]??={k}));c.addFilter("size",o=>{const m=memo[o.k];m.size??=o.k.length;return m.size;});
return {dir:{input:'src'}};};
