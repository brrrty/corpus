module.exports=async function(c){
  const webc=await import("@11ty/eleventy-plugin-webc");
  c.addPlugin(webc.default,{components:["_components/**/*.webc","npm:@11ty/eleventy-plugin-syntaxhighlight/*.webc"]});
  c.addFilter("shout",(s)=>String(s).toUpperCase());
  c.addFilter("here", function(){ return this.page.url; });
  c.addShortcode("edit", function(t){ return `<i>${t} ${this.page.inputPath}</i>`; });
  c.addShortcode("soon", async function(t){ const u=this.page.url; await null; return `<i>${t} ${u}</i>`; });
  return {dir:{input:"src"}};
};
