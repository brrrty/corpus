module.exports = (c) => { c.addCollection("g", (a) => a.getFilteredByGlob("posts/{_a}/*.md")); };
