module.exports = class { data() { return { permalink: "caught.xml" }; }
 async render() { let r; try { r = await this.renderTransforms('BOOM', { url: "/b/", outputPath: "b.html" }, "https://c.com/"); } catch (e) { r = "caught"; } return r; } };
