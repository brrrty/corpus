module.exports=function(c){
  c.addExtension("html",{ compile:async(input)=>async(data)=>"[html]"+input.replace("CONTENT",()=>data.content||"")});
  c.addTemplateFormats("html");
  return {dir:{input:"src"}};
};
