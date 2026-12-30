module.exports=function(c){
class S{constructor(){this.u=[]}get size(){return this.u.length}}; const s=new S(); c.addGlobalData("s",()=>s); c.addFilter("n",()=>s.u.join());c.on("eleventy.contentMap", async (m) => { s.u.push("y"); });
return {dir:{input:"src"}};};
