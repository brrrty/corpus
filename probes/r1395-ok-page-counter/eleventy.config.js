const m={};
module.exports=c=>{c.addFilter("ctx",u=>(m[u]??={n:0}));c.addShortcode("fig",function(){const o=(m[this.page.url]??={n:0});return "f"+(++o.n);});
return {dir:{input:'src'}};};
