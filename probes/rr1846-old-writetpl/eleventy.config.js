const fs=require('node:fs');
module.exports=(c)=>{
c.on('eleventy.before',()=>{fs.writeFileSync('src/gen.njk','gen {{ made }}');}); c.addGlobalData('made',()=>'m');
return {dir:{input:'src'}};
};
