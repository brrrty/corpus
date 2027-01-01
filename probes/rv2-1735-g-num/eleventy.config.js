module.exports = (c) => { c.addCollection("g", (a) => a.getFilteredByGlob("posts/{1}/*.md")); };
