const G=(f)=>(data)=>{ if(!data.collections.all.length) return ""; return f(data); };
module.exports=(c)=>{ let last; let n=0; let seen=[];
c.addGlobalData("eleventyComputed.a", ()=>G(d=>{n++; return n;}));
c.addGlobalData("eleventyComputed.b", ()=>G(d=>{n++; return d.a+'-'+n;}));
c.addGlobalData("eleventyComputed.e", ()=>G(d=>{n++; return d.b+'-'+n;}));

return {dir:{input:"src"}}; };
