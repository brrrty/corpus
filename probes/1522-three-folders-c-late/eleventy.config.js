module.exports=(c)=>{ let last; let n=0; const seen=new Map();
 c.addGlobalData("eleventyComputed.a",()=>(data)=>{ if(!data.collections.all.length) return "";
 const s=data.page.fileSlug;
if(s==='p001-0') last=true; if(s==='p002-0') return last?'had':'none'; return s;
 });
 return {dir:{input:"src"}};
};
