module.exports = class { data() { return { title: 'T', layout: 'l.njk', templateEngineOverride: 'njk,md' }; } render(d) { return '# hi *there* {{ title }} ' + d.page.templateSyntax; } };
