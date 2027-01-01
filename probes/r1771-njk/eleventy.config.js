module.exports=function(c){
  c.addExtension("njk",{ compile:async(input)=>async(data)=>"[njk]"+input.replace("CONTENT",()=>data.content||"")});
  c.addTemplateFormats("njk");
  return {dir:{input:"src"}};
};
