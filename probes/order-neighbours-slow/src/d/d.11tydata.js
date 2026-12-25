module.exports = async () => { await new Promise((r) => setTimeout(r, 300)); return { post: true, layout: 'post.njk' }; };
