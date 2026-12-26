module.exports = class { data() { return { title: 'T', layout: 'l.njk', templateEngineOverride: '11ty.js,md' }; } render(d) { return '# hi *there* {{ title }} ' + d.page.templateSyntax; } };
