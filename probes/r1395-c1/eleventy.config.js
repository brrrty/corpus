const memo={};
module.exports=c=>{c.addFilter("tagged",(l,k)=>(memo[k]??=l.filter(p=>p.data.rank>0)));c.addFilter("sortMemo",(s,h)=>{memo.x.sort((a,b)=>b.data.rank-a.data.rank);return h;});c.addFilter("withText",(l,s)=>l.map(p=>p.data.title).join()+"/"+s);
return {dir:{input:'src'}};};
