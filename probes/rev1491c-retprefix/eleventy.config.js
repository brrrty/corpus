module.exports=(c)=>{c.addFilter("s",()=>c.pathPrefix);c.on("eleventy.config",()=>{c.pathPrefix="/late/"});return {pathPrefix:"/sub/"}}
