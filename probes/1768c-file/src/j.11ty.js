module.exports = { data: { title: "J", layout: "l.njk", templateEngineOverride: "11ty.js,md", permalink: "/j/{{ title }}.html" }, render: (d) => "# file " + d.title };
