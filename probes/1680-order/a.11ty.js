module.exports = {
  data: { permalink: "o.txt" },
  render() {
    const css = this.css;
    const r = [this.css("a{b:c}"), css("d{e:f}"), this.css("g{h:i}", "x")];
    return [Object.keys(this).join(" "), JSON.stringify(r), this.getBundle("css"), this.getBundle("css", "x"), this.late(), String(this.early("z{}")), this.getBundle("early")].join("\n---\n");
  },
};
