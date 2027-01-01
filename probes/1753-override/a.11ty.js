module.exports = { data: { permalink: "o.txt" }, render() {
  return [Object.keys(this).join(" "), this.css("a"), this.getBundle("css"), this.js("b"), this.getBundle("js"), this.html("c"), this.getBundle("html"), this.slug("d"), this.getBundle("slug")].map(String).join("\n--\n");
} };
