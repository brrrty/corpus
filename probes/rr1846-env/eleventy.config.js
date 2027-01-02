const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{process.env.ZED='2';process.env.TZ='Asia/Tokyo'});c.addGlobalData('made',()=>process.env.ZED+new Date(0).getHours());
return {dir:{input:'src'}};};
