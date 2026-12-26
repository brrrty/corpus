module.exports = class { data() { return { permalink: "un.xml" }; }
 render() { const p = this.renderTransforms('<a href="/c/">c</a>', { url: "/u/", outputPath: "u.html" }, "https://c.com/"); return "got " + String(p); } };
