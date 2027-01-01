module.exports=async function(c){
  c.addCollection("posts",api=>api.getFilteredByTag("post"));
  const bundle=await import("@11ty/eleventy");
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  return {dir:{input:"src"}};
};
