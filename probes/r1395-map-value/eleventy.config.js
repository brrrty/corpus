const s=new Map();
module.exports=c=>{c.addFilter("st",t=>{s.set(t,1);return s;});
return {dir:{input:'src'}};};
