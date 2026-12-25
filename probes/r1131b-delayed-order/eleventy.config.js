module.exports=(c)=>{
c.addPlugin((c)=>{c.addTransform("fromPlugin",(h)=>h.replaceAll("MARK","plugin-saw-it"));});
c.addBundle("svg",{hoist:false,delayed:true});
c.addTransform("fromConfig",(h)=>h.replaceAll("OTHER","config-saw-it"));
};
