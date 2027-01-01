class Store { constructor(){ this.u = 1; } get g(){return 2;} }
module.exports=function(c){c.addGlobalData("env",process.env);c.addPreprocessor("drafts","*",(data,content)=>{if(data.draft)return false;});return {dir:{input:"src"}};};
