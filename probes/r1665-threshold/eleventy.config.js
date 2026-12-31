const { EleventyRenderPlugin } = require("@11ty/eleventy");
let calls=0;
module.exports=function(c){c.addPlugin(EleventyRenderPlugin);c.addTemplateFormats("css2");c.addFilter("bump",(x)=>x);c.addExtension("css2",{outputFileExtension:"css",useLayouts:false,compile:function(s,p){const c=++calls; return async()=>c>=6?'late':'early';}});return{dir:{input:"src",output:"_site"}};};
