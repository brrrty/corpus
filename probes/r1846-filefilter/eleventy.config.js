const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.mkdirSync('.cache',{recursive:true});fs.writeFileSync('.cache/m','[1,2]');}); c.addGlobalData('made',()=>JSON.parse(fs.readFileSync('.cache/m','utf8'))); c.addFilter('f',v=>v.length+'!');
return {dir:{input:'src'}};
};
