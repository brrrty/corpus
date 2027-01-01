module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default);
  c.addFilter("shout",(s)=>String(s).toUpperCase());
  c.addFilter("later", async function(){ await new Promise(r=>setTimeout(r,20)); return this.page.url; });
  return {dir:{input:"src"}};
};
