module.exports = { data: { date: '2024-01-01', permalink: '/o.txt' }, render: (d) => d.collections.all.map((p) => '/c/' in p).join() };
