const w={n:1};
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("b1",()=>{w.x=undefined;return "";});
return {dir:{input:'src'}};};
