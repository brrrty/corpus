module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.addTemplate("_includes/v.html","<x-card></x-card><p @text=\"title\"></p><main @raw=\"content\"></main>",{layout:"base.html"}); c.addTemplate("_includes/m.md","# M\n\n<div @raw=\"content\"></div>",{layout:"v.html",title:"VM"}); c.addLayoutAlias("vv","v.html"); c.addTemplate("vp.md","virt *page*",{layout:"m.md"});
  return {dir:{input:"src"},htmlTemplateEngine:"webc",markdownTemplateEngine:"webc"};
};
