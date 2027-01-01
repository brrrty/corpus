module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:"src/_c/*.webc"});
  c.addFilter("shout",(s)=>String(s).toUpperCase());
  c.addGlobalData("site",{name:"Site & co"});
  return {dir:{input:"src"}};
};
