module.exports = {
  data: { permalink: "o.txt" },
  render() {
    this.css("a{b:c}");
    return Object.keys(this).join(" ") + "\n" + typeof this.css + "\n" + this.getBundle("css") + "\n";
  },
};
