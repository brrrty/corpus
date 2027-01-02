const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{c.addTemplate('virt.njk','virt');}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
