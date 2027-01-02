const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('a.b',()=>'x');c.addGlobalData('a.c','y');
return {dir:{input:'src'}};};
