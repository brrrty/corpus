module.exports = { data: { title: 'T', templateEngineOverride: 'html', permalink: '/{{ title }}/index.html' }, render: (d) => '# hi *there* {{ title }} ' + d.page.templateSyntax };
