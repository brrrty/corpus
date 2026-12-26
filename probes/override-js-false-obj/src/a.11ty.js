module.exports = { data: { title: 'T', templateEngineOverride: false, permalink: '/{{ title }}/index.html' }, render: (d) => '# hi *there* {{ title }} ' + d.page.templateSyntax };
