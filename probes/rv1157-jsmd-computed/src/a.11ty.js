module.exports = { data: { title: 'T', layout: 'base.njk', templateEngineOverride: '11ty.js,md', eleventyComputed: { x: 'v {{ title }}', y: (d) => d.x + '!' } }, render: (d) => `*${d.x}* ${d.y}` };
