const memo={};
module.exports=c=>{c.addFilter("tagged",(l,k)=>(memo[k]??=l.filter(p=>p.data.rank>0)));c.addFilter("byRank",l=>l.sort((a,b)=>a.data.rank-b.data.rank));
return {dir:{input:'src'}};};
