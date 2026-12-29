const w={n:1};let k=0;
module.exports=c=>{c.addFilter("w",()=>w);c.addFilter("mk",i=>({i}));c.addFilter("mk2",i=>{k++;return {i};});c.addShortcode("bump",()=>{w.n=9;return "";});
return {dir:{input:'src'}};};
