module.exports=function(c){
const l=["x"]; c.addTemplate("v.njk","{{ k | join }}",{k:l,date:new Date(0)});c.on("eleventy.contentMap", async (m) => { l.push("y"); });
return {dir:{input:"src"}};};
