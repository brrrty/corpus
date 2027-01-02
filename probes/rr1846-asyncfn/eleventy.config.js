const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.mkdirSync('.cache',{recursive:true});fs.writeFileSync('.cache/m.json','["a","b"]');fs.appendFileSync('runs','r');});c.addGlobalData('made',async()=>{await new Promise(r=>setTimeout(r,20));return fs.readFileSync('.cache/m.json','utf8')});c.addFilter('up',s=>String(s).toUpperCase());
return {dir:{input:'src'}};};
