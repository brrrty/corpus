const w={d:new Date(0)};
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("bump",()=>{w.d.setTime(86400000);return "";});c.addFilter("iso",d=>d.toISOString());
return {dir:{input:'src'}};};
