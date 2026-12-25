module.exports=async(c)=>{const {feedPlugin}=await import("@11ty/eleventy-plugin-rss");
c.addPlugin(feedPlugin,{type:"atom",outputPath:"/feed.xml",collection:{name:"posts"},metadata:{title:"T",base:"https://example.com/",author:{name:"A"}}});
c.addBundle("sprites",{hoist:false,delayed:true});
c.addTransform("t",function(h){for(const m of h.matchAll(/data-i="(\w+)"/g))c.getBundleManagers().sprites.addToPage(this.page.url,"<s>"+m[1]+"</s>");return h;});};
