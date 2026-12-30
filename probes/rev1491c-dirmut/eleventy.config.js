module.exports=(c)=>{c.on("eleventy.before",({dir,directories})=>{c.o=0});c.on("eleventy.config",()=>{c.dir.output="zz"});c.addFilter("s",()=>c.dir.output+" "+c.directories.output)}
