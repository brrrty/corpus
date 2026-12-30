const G=(f)=>(data)=>{ if(!data.collections.all.length) return ""; return f(data); };
module.exports=(c)=>{ let last; let n=0; let seen=[];
c.addGlobalData("eleventyComputed.b", ()=>G(d=>{const h=d.t; n++; return n;}));

return {dir:{input:"src"}}; };
