module.exports = { data: { date: '2024-01-01', permalink: '/o.txt' }, render: ({collections:{byUrl:m}}) => ['/c/' in m, '/no/' in m, m['/c/'].data.title, typeof m['/no/']].join() };
