const w={n:1,a:5};
module.exports=c=>{c.addFilter("w",()=>w);c.addTransform("t",(s)=>{w.n++;return s;});
return {dir:{input:'src'}};};
