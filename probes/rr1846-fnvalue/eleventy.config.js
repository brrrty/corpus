const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.appendFileSync('runs','r');});c.addGlobalData('made',()=>({f:()=>'called',d:new Date(0),m:[1,{a:2}]}));
return {dir:{input:'src'}};};
