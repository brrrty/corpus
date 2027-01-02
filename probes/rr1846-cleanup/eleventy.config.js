const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.mkdirSync('.cache',{recursive:true});fs.writeFileSync('.cache/m.json','["a","b"]');fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>JSON.parse(fs.readFileSync('.cache/m.json','utf8')).join());c.addFilter('up',s=>String(s).toUpperCase());c.on('eleventy.after',()=>fs.rmSync('.cache',{recursive:true}));
return {dir:{input:'src'}};};
