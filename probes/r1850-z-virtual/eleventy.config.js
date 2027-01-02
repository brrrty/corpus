module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.addTemplate("_includes/v.html","---\ntitle: Front\n---\n<main :title=\"title\"><x-card></x-card><div @raw=\"content\" webc:nokeep></div></main>",{title:"Data"});
  c.addTemplate("_includes/w.md","# Virtual\n\n<div @raw=\"content\" webc:nokeep></div>",{layout:"v.html"});
  return {dir:{input:"src"},htmlTemplateEngine:"webc",markdownTemplateEngine:"webc"};
};
