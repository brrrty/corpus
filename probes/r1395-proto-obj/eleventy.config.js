const base={n:1};const w=Object.create(base);
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("bump",()=>{base.n=7;return "";});
return {dir:{input:'src'}};};
