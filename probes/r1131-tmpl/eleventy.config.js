module.exports=(c)=>{c.addBundle("sprites",{hoist:false,delayed:true});
c.addFilter("f",function(v){c.getBundleManagers().sprites.addToPage(this.page.url,"<i>"+v+"</i>");return v;});};
