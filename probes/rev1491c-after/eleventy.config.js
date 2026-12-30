module.exports=(c)=>{for(const e of ["eleventy.after","eleventy.beforeConfig"])c.on(e,()=>{c.addTransform("t",h=>h+"T");c.setQuietMode(true)});c.addTransform("a",h=>h+"A")}
