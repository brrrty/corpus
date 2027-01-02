const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>{c.ignores.add('src/skip.njk');return 'm'});
return {dir:{input:'src'}};};
