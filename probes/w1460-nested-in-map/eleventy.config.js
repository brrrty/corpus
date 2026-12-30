module.exports=function(c){
const o={n:1}; c.addGlobalData("mm",()=>new Map([["a",o]]));c.on("eleventy.contentMap", async (m) => { o.n=2; });
return {dir:{input:"src"}};};
