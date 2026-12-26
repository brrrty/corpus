module.exports = { data: { title: 'T', templateEngineOverride: '11ty.js,md', permalink: '/{{ title }}/index.html' }, render: (d) => '# hi *there* {{ title }} ' + d.page.templateSyntax };
