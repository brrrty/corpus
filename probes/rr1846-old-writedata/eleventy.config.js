const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.mkdirSync('src/_data',{recursive:true});fs.writeFileSync('src/_data/d.json','{"k":5}');}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
