const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>{c.addFilter('late',s=>s+'!');return 'm'});
return {dir:{input:'src'}};};
