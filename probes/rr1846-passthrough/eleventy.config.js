const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>{c.addPassthroughCopy('src/x.txt');return 'm'});
return {dir:{input:'src'}};};
