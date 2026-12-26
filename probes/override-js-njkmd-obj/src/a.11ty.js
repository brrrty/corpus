module.exports = { data: { title: 'T', templateEngineOverride: 'njk,md', permalink: '/{{ title }}/index.html' }, render: (d) => '# hi *there* {{ title }} ' + d.page.templateSyntax };
