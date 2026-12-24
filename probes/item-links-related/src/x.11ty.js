module.exports = { data: { permalink: '/x.txt' }, render: ({ collections: { posts } }) => [...new Set([...posts[0].data.related, ...posts])].map((p) => p.data.title).join() };
