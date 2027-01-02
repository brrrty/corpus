const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{c.addTransform('t',s=>s+'T');}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
