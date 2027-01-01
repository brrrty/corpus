module.exports = class { get bundle() { return { css: "layout{}" }; } data() { return { layout: "l.njk" }; } render(d) { return `<main>${d.content}</main>`; } };
