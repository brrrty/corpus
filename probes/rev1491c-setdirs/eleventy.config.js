module.exports=(c)=>{c.on("eleventy.config",()=>{c.setOutputDirectory("out2");c.setIncludesDirectory("inc2");c.setInputDirectory("in2")});c.addFilter("s",()=>c.directories.output+c.dir.output)}
