module.exports=async(c)=>{c.on("eleventy.config",async()=>{await new Promise(r=>setTimeout(r,20));c.addTransform("l",h=>h+"L");c.addGlobalData("g",()=>"late")});c.addGlobalData("g",async()=>"early")}
