module.exports = { data: { title: 'T', layout: 'base.njk', templateEngineOverride: 'liquid', eleventyComputed: { permalink: '/{{ title }}/x/' } }, render: () => 'n' };
