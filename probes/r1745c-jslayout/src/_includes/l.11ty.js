module.exports = { render(d) { return d.content + this.list(1) + (d.page.notes || []).join(); } };
