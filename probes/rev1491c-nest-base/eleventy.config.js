module.exports=(c)=>{c.on("eleventy.config",()=>{ c.addPlugin(p=>{p.addPlugin(p.resolvePlugin('@11ty/eleventy/html-base-plugin'))},{immediate:true})});return {pathPrefix:'/sub/'}}
