let keep=null;
const hold=(p,i,l)=>{keep=l;return p.data.rank!==5};
const cmp=(a,b)=>a.data.rank-b.data.rank;
module.exports=function(c){
  c.addCollection("posts",(api)=>{let posts=api.getFilteredByTag("post").filter(p=>`${p.data.title}x`!=="onex").sort();return posts});c.addFilter("rv",l=>l.reverse()); c.addFilter("byRank",l=>l.sort((a,b)=>b.data.rank-a.data.rank)); c.addFilter("titles",l=>l.map(p=>p.data.title).join());
  return {dir:{input:"src"}};
};
