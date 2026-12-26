module.exports = class { data() { return { title: 'T', layout: 'l.njk', templateEngineOverride: 'njk' }; } render(d) { return '# hi *there* {{ title }} ' + d.page.templateSyntax; } };
