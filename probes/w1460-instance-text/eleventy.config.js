module.exports=function(c){
class S{constructor(){this.u=1}toString(){return "s"+this.u}}; const s=new S(); c.addGlobalData("s",()=>s);c.on("eleventy.contentMap", async (m) => { s.u=2; });
return {dir:{input:"src"}};};
