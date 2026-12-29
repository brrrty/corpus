const m={};
module.exports=c=>{c.addFilter("cards",(l,k)=>(m[k]??=l.map(p=>({t:p.data.title,r:p.data.rank}))));c.addFilter("cr",l=>l.sort((a,b)=>b.r-a.r));c.addFilter("showc",l=>l.map(x=>x.t+(x.s??"")).join());c.addShortcode("markall",s=>{m.x.forEach(x=>{x.s=s;});return "";});
return {dir:{input:'src'}};};
