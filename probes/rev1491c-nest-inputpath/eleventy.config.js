module.exports=(c)=>{c.on("eleventy.config",()=>{ c.addPlugin(p=>{p.addPlugin(p.resolvePlugin('@11ty/eleventy/inputpath-to-url-plugin'))},{immediate:true})})}
