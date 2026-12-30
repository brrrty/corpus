module.exports=(c)=>{c.on("eleventy.config",()=>{ c.addPlugin(c.resolvePlugin('@11ty/eleventy/render-plugin'),{immediate:true})})}
