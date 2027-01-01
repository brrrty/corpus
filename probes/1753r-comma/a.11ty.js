module.exports = { data: { permalink: "a.txt" }, render() {
  const r = [this.css(" x{} "), this.css(""), this.css("x{}"), this.css("u{}", undefined, "/a.txt"), this.css("b{}", "p,q"), this.css("c{}", "p,r"), this.css("e{}", ""), this.css("n{}", null)];
  return [JSON.stringify(r), ...["default", "p", "q", "r"].map((b) => this.getBundle("css", b)), this.getBundle("css")].join("\n--\n");
} };
