const G=(f)=>(data)=>{ if(!data.collections.all.length) return ""; return f(data); };
module.exports=(c)=>{ let last; let n=0; let seen=[];
c.addGlobalData("eleventyComputed.a.x", ()=>G(d=>d.page.fileSlug));
c.addGlobalData("eleventyComputed.a.y", ()=>G(d=>d.collections.post.map(p=>p.fileSlug)));

return {dir:{input:"src"}}; };
