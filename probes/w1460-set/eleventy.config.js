module.exports=function(c){
const s=new Set(); c.addGlobalData("s",()=>s); c.addFilter("n",()=>[...s].join());c.on("eleventy.contentMap", async (m) => { s.add("y"); });
return {dir:{input:"src"}};};
