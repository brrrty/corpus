const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{c.addFilter('zz',s=>s+'Z');}); c.addGlobalData('made',()=>'m'); c.addFilter('zz',s=>s+'Y');
return {dir:{input:'src'}};
};
