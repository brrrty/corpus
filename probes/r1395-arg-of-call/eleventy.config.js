const w=[1];
module.exports=c=>{c.addFilter("w",()=>w);c.addFilter("show",(l,x)=>l.length+x);c.addFilter("grow",(x)=>{w.push(1);return x;});
return {dir:{input:'src'}};};
