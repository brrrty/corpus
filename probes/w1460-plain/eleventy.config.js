module.exports=function(c){
const obj={n:1,deep:{n:1}}; c.addGlobalData("obj",obj); const rows=[{n:{v:1}}]; c.addGlobalData("rows",rows); const at=new Date(0); c.addGlobalData("at",at);
c.on("eleventy.contentMap",()=>{obj.n=2;obj.deep.n=2;obj.deep.more=[7];rows[0].n.v=2;at.setTime(5);});
return {dir:{input:"src"}};};
