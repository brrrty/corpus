module.exports = { data: { title: 'T', templateEngineOverride: '', permalink: '/{{ title }}/index.html' }, render: (d) => '# hi *there* {{ title }} ' + d.page.templateSyntax };
