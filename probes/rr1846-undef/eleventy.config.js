const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>undefined);c.addGlobalData('n',()=>null);
return {dir:{input:'src'}};};
