module.exports=function(c){
  c.addExtension("foo",{key:"html"});
  c.addTemplateFormats("foo");
  return {dir:{input:"src"}};
};
