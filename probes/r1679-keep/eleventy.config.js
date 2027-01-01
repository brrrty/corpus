let keep=null;
const hold=(p,i,l)=>{keep=l;return p.data.rank!==5};
const cmp=(a,b)=>a.data.rank-b.data.rank;
module.exports=async function(c){
  c.addCollection("posts",api=>api.getFilteredByTag("post").filter(p=>!p.data.draft).sort((a,b)=>a.data.rank-b.data.rank));const webc=await import("@11ty/eleventy-plugin-webc");c.addPlugin(webc.default,{components:"src/_c/*.webc"});c.addFilter("rv",l=>l.reverse()); let was; c.addFilter("stash",l=>{was=l;return ""}); c.addFilter("same",l=>String(was===l)); c.addFilter("byRank",l=>l.sort((a,b)=>b.data.rank-a.data.rank)); c.addFilter("titles",l=>l.map(p=>p.data.title).join());
  return {dir:{input:"src"}};
};
