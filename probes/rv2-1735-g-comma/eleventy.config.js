module.exports = (c) => { c.addCollection("g", (a) => a.getFilteredByGlob("posts/{a.b,{x}}/*.md")); };
