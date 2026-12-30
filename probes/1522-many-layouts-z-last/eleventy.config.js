module.exports=(c)=>{ let last; let n=0; const seen=new Map();
 c.addGlobalData("eleventyComputed.a",()=>(data)=>{ if(!data.collections.all.length) return "";
 const s=data.page.fileSlug;
return 'n'+(n++);
 });
 return {dir:{input:"src"}};
};
