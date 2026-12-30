module.exports=function(c){
const l=["x"]; c.addCollection("m",(api)=>{const a=api.getAll(); for(const p of a)p.data.w=l; return a;});c.on("eleventy.contentMap", async (m) => { l.push("y"); });
return {dir:{input:"src"}};};
