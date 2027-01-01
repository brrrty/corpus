module.exports=async function(c){
  c.addCollection("posts",api=>api.getFilteredByTag("post").sort((a,b)=>a.data.rank-b.data.rank));
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.addFilter("titles",l=>l.map(p=>p.data.title).join());
  c.addFilter("slow",async(l,ms)=>{await new Promise(r=>setTimeout(r,ms));return l.map(p=>p.data.title).join()});
  const e=await import("@11ty/eleventy"); c.addPlugin(e.EleventyRenderPlugin);
  return {dir:{input:"src"}};
};
