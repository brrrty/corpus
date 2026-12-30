const G=(f)=>(data)=>{ if(!data.collections.all.length) return ""; return f(data); };
module.exports=(c)=>{ let last; let n=0; let seen=[];
c.addGlobalData("eleventyComputed.a", ()=>G(d=>last=d.page.fileSlug));
c.addGlobalData("eleventyComputed.b", ()=>G(d=>last));

return {dir:{input:"src"}}; };
