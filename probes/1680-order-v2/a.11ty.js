module.exports = {
  data: { permalink: "o.txt" },
  render() {
    const self = this;
    const r = [this.css("a{b:c}"), self.css("d{e:f}"), this.css("g{h:i}", "x")];
    return [Object.keys(this).join(" "), JSON.stringify(r), this.getBundle("css"), this.getBundle("css", "x")].join("\n---\n");
  },
};
