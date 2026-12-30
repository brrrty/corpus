module.exports = { eleventyComputed: { t: (d) => String(d.collections.post.map((p) => p.data.dk)) } };
