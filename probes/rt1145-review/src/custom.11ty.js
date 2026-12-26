module.exports = class { data() { return { permalink: "custom.xml" }; }
 async render() { return await this.renderTransforms('<a href="/c/">c</a>', { url: "/made/up/", outputPath: "x/up.html" }, "https://c.com/"); } };
