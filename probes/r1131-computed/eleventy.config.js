module.exports=(c)=>{c.addBundle("sprites",{hoist:false,delayed:true});
c.addGlobalData("eleventyComputed",{ic:(d)=>{c.getBundleManagers().sprites.addToPage(d.page.url,"<i>c</i>");return "v";}});};
