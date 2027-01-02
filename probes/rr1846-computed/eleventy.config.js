const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>'m');c.addGlobalData('eleventyComputed',()=>({t:(d)=>d.made+d.page.url}));
return {dir:{input:'src'}};};
