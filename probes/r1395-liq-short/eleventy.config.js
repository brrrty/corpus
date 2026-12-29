const marks=[{t:1}];
module.exports=c=>{c.addFilter("marks",()=>marks);c.addShortcode("mark",()=>{marks[0].s="!";return "";});
return {dir:{input:'src'}};};
