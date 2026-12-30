module.exports=(c)=>{c.addPlugin((p)=>{p.addTransform("p",h=>h+"P");p.on("eleventy.config",(tc)=>{p.addTransform("l",h=>h+"L");tc.userConfig.addTransform("m",h=>h+"M")})})}
