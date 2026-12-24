module.exports = { eleventyComputed: { count: (data) => `c${data.collections.posts.length}${data.title}` } };
