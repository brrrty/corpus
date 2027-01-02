module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.amendLibrary("md",m=>m.set({breaks:true,typographer:true})); c.addFilter("up",s=>String(s).toUpperCase());
  return {dir:{input:"src"},htmlTemplateEngine:"webc",markdownTemplateEngine:"webc"};
};
