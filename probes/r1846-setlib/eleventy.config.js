const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{c.setLayoutResolution&&0;c.addShortcode('s',()=>'S');}); c.addShortcode('s',()=>'R'); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
