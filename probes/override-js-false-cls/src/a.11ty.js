module.exports = class { data() { return { title: 'T', layout: 'l.njk', templateEngineOverride: false }; } render(d) { return '# hi *there* {{ title }} ' + d.page.templateSyntax; } };
