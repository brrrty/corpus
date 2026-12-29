const w={n:1};
module.exports=c=>{c.addNunjucksGlobal("w",()=>w);c.addNunjucksGlobal("bump",()=>{w.n++;return "";});
return {dir:{input:'src'}};};
