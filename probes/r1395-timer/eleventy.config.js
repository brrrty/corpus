const w={n:1};
module.exports=c=>{c.addFilter("w",()=>w);c.addAsyncShortcode("wait",async()=>{await new Promise(r=>setTimeout(r,20));w.n=5;return "";});
return {dir:{input:'src'}};};
