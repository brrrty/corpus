module.exports = { data: { permalink: "/b2/" }, render(d) { return this.n("a") + (d.page.notes || []).join(); } };
