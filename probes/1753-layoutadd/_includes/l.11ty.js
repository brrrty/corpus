module.exports = class { render(d) { this.css("body{}"); return `<style>${this.getBundle("css")}</style>${d.content}`; } };
