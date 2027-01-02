const fs=require('node:fs');
module.exports=(c)=>{
c.addPlugin(require('./plug.cjs')); c.on('eleventy.before',()=>{fs.mkdirSync('.cache',{recursive:true});fs.writeFileSync('.cache/seen',fs.existsSync('.cache/css')?fs.readFileSync('.cache/css','utf8'):'missing');}); c.addGlobalData('made',()=>'m'); c.addFilter('seen',()=>fs.readFileSync('.cache/seen','utf8'));
return {dir:{input:'src'}};
};
