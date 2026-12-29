const cache={};let z=0;
module.exports=c=>{c.addAsyncFilter("get",async k=>{cache[k]??={k};return cache;});c.addAsyncShortcode("slow",async()=>{await new Promise(r=>setTimeout(r,30));z++;return "";});
return {dir:{input:'src'}};};
