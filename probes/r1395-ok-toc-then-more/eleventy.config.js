const notes=[];
module.exports=c=>{c.addShortcode("note",t=>{notes.push(t);return "["+notes.length+"]";});c.addFilter("notes",()=>notes);
return {dir:{input:'src'}};};
