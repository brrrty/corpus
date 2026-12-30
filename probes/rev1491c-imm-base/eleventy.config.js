module.exports=(c)=>{c.on("eleventy.config",()=>{ c.addPlugin(c.resolvePlugin('@11ty/eleventy/html-base-plugin'),{immediate:true})});return {pathPrefix:'/sub/'}}
