const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>'m');c.addCollection('x',a=>a.getAll().map(i=>i.data.made));
return {dir:{input:'src'}};};
