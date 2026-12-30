const G=(f)=>(data)=>{ if(!data.collections.all.length) return ""; return f(data); };
module.exports=(c)=>{ let last; let n=0; let seen=[];
c.addFilter("keep",(x,s)=>{last=s; return s;});
c.addGlobalData("eleventyComputed.a", "{{ collections.all | keep: page.fileSlug }}");
c.addGlobalData("eleventyComputed.b", ()=>G(d=>last));

return {dir:{input:"src"}}; };
