module.exports = class { render(d) { return `<style>${this.getBundle("css")}</style><i>${typeof this.css} ${this.getBundleFileUrl("css")}</i>${d.content}`; } };
