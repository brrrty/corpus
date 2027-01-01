let keep=null;
const hold=(p,i,l)=>{keep=l;return p.data.rank!==5};
const cmp=(a,b)=>a.data.rank-b.data.rank;
module.exports=function(c){
  c.addCollection("posts",api=>api.getFilteredByTag("post").filter(p=>!p.data.draft).sort((a,b)=>a.data.rank-b.data.rank));let last,seen=[];c.addTemplateFormats("rev");c.addExtension("rev",{outputFileExtension:"html",compile:(text)=>(data)=>{const was=last?last.title:"none";last=data;const l=data.collections.posts;if(text.startsWith("reverse"))l.reverse();return was+l.map(p=>p.data.title).join()}});
  return {dir:{input:"src"}};
};
