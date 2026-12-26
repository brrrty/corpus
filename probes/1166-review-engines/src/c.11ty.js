module.exports = { data: { date: '2020-02-03' }, render: (d) => d.collections.post.map((p) => (p.data.back ?? []).join('-')).join(';') };
