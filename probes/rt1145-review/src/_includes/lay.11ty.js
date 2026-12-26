module.exports = class { async render(d) { return "<main>" + (await this.renderTransforms(d.content, d.page, "https://lay.com/")) + "</main>"; } };
