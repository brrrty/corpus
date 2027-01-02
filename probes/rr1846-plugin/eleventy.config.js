const fs=require('node:fs');
module.exports=(c)=>{
c.addPlugin((c)=>{c.on('eleventy.before',(a)=>{fs.writeFileSync('args',JSON.stringify(a))});c.addGlobalData('made',()=>Object.keys(c.globalData).join())});
return {dir:{input:'src'}};};
