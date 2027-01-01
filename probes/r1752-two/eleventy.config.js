let keep=null;
const hold=(p,i,l)=>{keep=l;return p.data.rank!==5};
const cmp=(a,b)=>a.data.rank-b.data.rank;
module.exports=function(c){
  c.addCollection("posts",api=>api.getAllSorted().filter(p=>p.data.rank).reverse());c.addCollection("other",api=>api.getAllSorted().reverse());c.addCollection("dated",api=>api.getSortedByDate().reverse());c.addTemplateFormats("rev");
  c.addExtension("rev",{outputFileExtension:"html",compile:(text)=>(data)=>{const l=data.collections.posts;if(text.startsWith("reverse"))l.reverse();if(text.startsWith("sort"))l.sort((a,b)=>b.data.rank-a.data.rank);return l.map(p=>p.data.title).join()}});c.addFilter("rv",l=>l.reverse()); c.addFilter("byRank",l=>l.sort((a,b)=>b.data.rank-a.data.rank)); c.addFilter("titles",l=>l.map(p=>p.data.title).join());
  return {dir:{input:"src"}};
};
