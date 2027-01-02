module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.addTemplate("_includes/v.html","<main @raw=\"content\" webc:nokeep></main>");
  return {dir:{input:"src"},htmlTemplateEngine:"webc"};
};
