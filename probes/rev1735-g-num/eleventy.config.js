export default (c) => { c.addCollection("g", (a) => a.getFilteredByGlob("posts/{1}/*.md")); };
