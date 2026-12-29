const w=[Object.freeze({items:['a']})];
module.exports=c=>{c.addFilter("w",()=>w);c.addShortcode("add",t=>{w[0].items.push(t);return "";});
return {dir:{input:'src'}};};
