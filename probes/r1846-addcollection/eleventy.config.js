const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{c.addCollection('z',()=>[1,2]);}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
