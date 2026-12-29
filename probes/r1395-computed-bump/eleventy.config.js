const w={n:1};
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("bump",()=>{w.n++;return "";});
return {dir:{input:'src'}};};
