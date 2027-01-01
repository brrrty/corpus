module.exports=function(c){
  c.addExtension("md",{ compile:async(input)=>async(data)=>"[md]"+input.replace("CONTENT",()=>data.content||"")});
  c.addTemplateFormats("md");
  return {dir:{input:"src"}};
};
