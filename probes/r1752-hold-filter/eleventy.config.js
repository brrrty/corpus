let keep=null;
const hold=(p,i,l)=>{keep=l;return p.data.rank!==5};
const cmp=(a,b)=>a.data.rank-b.data.rank;
module.exports=function(c){
  c.addCollection("posts",api=>api.getFilteredByTag("post").filter(p=>!p.data.draft).sort((a,b)=>a.data.rank-b.data.rank));let last,seen=[];c.addTemplateFormats("rev");c.addExtension("rev",{outputFileExtension:"html",compile:(text)=>(data)=>{last=data;const l=data.collections.posts;if(text.startsWith("reverse"))l.reverse();return l.map(p=>p.data.title).join()}});c.addFilter("lastp",()=>last?last.collections.posts.map(p=>p.data.title).join():"none");
  return {dir:{input:"src"}};
};
