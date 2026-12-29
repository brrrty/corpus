let n=1;const w={get v(){return n;}};
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("add",()=>{n++;return "";});
return {dir:{input:'src'}};};
