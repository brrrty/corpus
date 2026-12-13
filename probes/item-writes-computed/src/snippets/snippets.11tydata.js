module.exports = {
  eleventyComputed: {
    pj: (data) => (data.prevPost ? data.prevPost.data.title : "none") + "/" + (data.nextPost ? data.nextPost.data.title : "none"),
  },
};
