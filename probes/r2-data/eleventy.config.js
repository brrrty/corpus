module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.addLayoutAlias("al","base.html"); c.addLayoutAlias("out","../other/o.html"); c.addGlobalData("site",{n:"S"});
  return {dir:{input:"src"},htmlTemplateEngine:"webc",markdownTemplateEngine:"webc"};
};
