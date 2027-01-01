module.exports=async function(c){
  c.addCollection("posts",api=>api.getFilteredByTag("post").sort((a,b)=>a.data.rank-b.data.rank));
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc",useTransform:true});
  c.addFilter("titles",l=>l.map(p=>p.data.title).join());
  return {dir:{input:"src"}};
};
