module.exports=(c)=>{c.addBundle("sprites",{hoist:false,delayed:true});
c.getBundleManagers().sprites.addToPage("/","<i>load</i>");
c.on("eleventy.before",()=>{c.getBundleManagers().sprites.addToPage("/","<i>before</i>")});};
