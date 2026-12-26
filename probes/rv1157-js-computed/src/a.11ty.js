module.exports = { data: { title: 'T', layout: 'base.njk', templateEngineOverride: '11ty.js', eleventyComputed: { x: 'v {{ title }}' } }, render: (d) => `*${d.x}*` };
