const cache={};
module.exports=c=>{c.addFilter("get",k=>{cache[k]??={k};return cache;});
return {dir:{input:'src'}};};
