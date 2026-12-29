const reg=[];
module.exports=c=>{c.addAsyncFilter("reg",async t=>{await 1;reg.push(t);return reg;});
return {dir:{input:'src'}};};
