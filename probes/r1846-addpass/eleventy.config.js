const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.writeFileSync('x.txt','x');c.addPassthroughCopy('x.txt');}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
