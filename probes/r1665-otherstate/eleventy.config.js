const { EleventyRenderPlugin } = require("@11ty/eleventy");
let n=0;
module.exports=function(c){c.addPlugin(EleventyRenderPlugin);c.addTemplateFormats("css2");c.addFilter("bump",(x)=>x);c.addFilter("seq",(x)=>x+(++n));c.addExtension("css2",{outputFileExtension:"css",useLayouts:false,compile:function(s,p){const css=s.toUpperCase(); return async()=>css;}});return{dir:{input:"src",output:"_site"}};};
