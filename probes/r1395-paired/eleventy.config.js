const marks=[{t:1}];
module.exports=c=>{c.addFilter("marks",()=>marks);c.addPairedShortcode("mark",(b)=>{marks[0].s="!";return b;});
return {dir:{input:'src'}};};
