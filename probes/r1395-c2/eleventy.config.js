const memo={};
module.exports=c=>{c.addFilter("tagged",(l,k)=>(memo[k]??=l.filter(p=>p.data.rank>0)));c.addFilter("byRank",l=>l.sort((a,b)=>b.data.rank-a.data.rank));c.addShortcode("sortit",k=>{memo.x.sort((a,b)=>a.data[k]<b.data[k]?-1:1);return "";});c.addFilter("titles",l=>l.map(p=>p.data.title).join());
return {dir:{input:'src'}};};
