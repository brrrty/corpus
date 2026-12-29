const s=new Set();
module.exports=c=>{c.addFilter("st",t=>{s.add(t);return s;});
return {dir:{input:'src'}};};
