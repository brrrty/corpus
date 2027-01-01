module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.addLayoutAlias("main","sub/inner.webc");
  return {dir:{input:"src",layouts:"_layouts"}};
};
