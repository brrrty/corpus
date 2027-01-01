const shared={src:"first"};
const image=(url)=>Object.defineProperty({jpeg:[{url}]},"eleventyImage",{value:{attrs:shared}});
const one=image("/1.jpg");
module.exports={one,set(v){shared.src=v;return ""},get:()=>one};
