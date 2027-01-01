module.exports = class { data() { return { permalink: "/j.xml" }; }
  async render() { return await this.renderTransforms('<a href="/a/">1</a><a href="../r?x=1#f">2</a><img src="i.png">', { url: "/p/q/", outputPath: "_site/p/q/index.html", inputPath: "./src/p.md" }, "https://e.com/s/"); } };
