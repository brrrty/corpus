const G=(f)=>(data)=>{ if(!data.collections.all.length) return ""; return f(data); };
module.exports=(c)=>{ let last; let n=0; let seen=[];
const m=new Map(); const get=(d)=>{const k=d.page.url; if(!m.has(k)) m.set(k,d.collections.post.findIndex(p=>p.url===k)); return m.get(k);};
c.addGlobalData("eleventyComputed.a", ()=>G(d=>get(d)));
c.addGlobalData("eleventyComputed.b", ()=>G(d=>get(d)+1));

return {dir:{input:"src"}}; };
