module.exports=(c)=>{c.on("eleventy.config",()=>{ c.addPlugin(p=>{p.addPlugin(q=>{q.addTransform('t',h=>h+'T');q.addCollection('k',()=>[1])});p.addFilter('f',()=>1)},{immediate:true})})}
