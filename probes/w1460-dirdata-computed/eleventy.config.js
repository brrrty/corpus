module.exports=function(c){
const l=["x"]; globalThis.L=l;c.on("eleventy.contentMap", async (m) => { l.push("y"); });
return {dir:{input:"src"}};};
