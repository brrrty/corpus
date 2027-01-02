const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>'m');c.on('eleventy.after',({results,runMode})=>{fs.writeFileSync('after',results.length+runMode)});
return {dir:{input:'src'}};};
