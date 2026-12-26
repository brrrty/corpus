class B { async render(d) { return `# ${d.title}\n\n<b>x</b>`; } }
module.exports = class extends B { get data() { return { title: 'T', layout: 'base.njk', templateEngineOverride: 'md,11ty.js' }; } };
