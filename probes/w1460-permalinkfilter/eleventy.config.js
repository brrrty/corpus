module.exports=function(c){
const s={n:1}; c.addFilter("s",()=>s);c.on("eleventy.contentMap", async (m) => { s.n=2; });
return {dir:{input:"src"}};};
