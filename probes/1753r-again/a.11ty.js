module.exports = { data: { permalink: "a.txt" }, render() {
  return [Object.keys(this).join(" "), this.css("a{}"), this.js("b()"), this.html("c"), this.getBundle("css"), this.getBundle("js")].map(String).join("\n--\n");
} };
