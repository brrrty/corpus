module.exports = { data: { title: 'T', layout: 'base.njk', templateEngineOverride: '11ty.js,md', permalink: (d) => `/q/${d.title}-{{ title }}/` }, render: () => '    code' };
