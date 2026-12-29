const w={a:0};
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("on",()=>{w.a=1;return "";});c.addShortcode("off",()=>{w.a=0;return "";});
return {dir:{input:'src'}};};
