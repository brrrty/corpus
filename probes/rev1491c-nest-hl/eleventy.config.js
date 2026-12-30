module.exports=(c)=>{const h=require('@11ty/eleventy-plugin-syntaxhighlight');c.on("eleventy.config",()=>{ c.addPlugin(p=>{p.addPlugin(h.default||h)},{immediate:true})})}
