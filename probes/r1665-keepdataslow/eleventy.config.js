const { EleventyRenderPlugin } = require("@11ty/eleventy");
const kept={};
module.exports=function(c){c.addPlugin(EleventyRenderPlugin);c.addTemplateFormats("css2");c.addFilter("bump",(x)=>x);c.addExtension("css2",{outputFileExtension:"css",useLayouts:false,compile:function(s,p){if(kept[p]) return async()=>kept[p]; return async(d)=>{await new Promise(r=>setTimeout(r,5)); return (kept[p]=s+d.x)};}});return{dir:{input:"src",output:"_site"}};};
