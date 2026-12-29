module.exports = { eleventyComputed: { rel: (d) => d.collections.post.map((p) => p.data.title).join() } };
