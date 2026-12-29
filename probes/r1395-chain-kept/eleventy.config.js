const w=[{n:1},{n:2}];
module.exports=c=>{c.addFilter("w",()=>w);c.addFilter("same",x=>x);c.addShortcode("bump",()=>{w[0].n=9;return "";});
return {dir:{input:'src'}};};
