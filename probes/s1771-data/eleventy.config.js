module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default);
  c.addFilter("shout",(s)=>String(s).toUpperCase());
  return {dir:{input:"src"}};
};
