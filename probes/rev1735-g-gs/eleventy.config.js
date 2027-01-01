export default (c) => { c.addCollection("g", (a) => a.getFilteredByGlob("posts/{**}/*.md")); };
