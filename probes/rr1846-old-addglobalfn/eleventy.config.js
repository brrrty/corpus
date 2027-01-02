const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{c.addGlobalData('late',()=>'L');}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
