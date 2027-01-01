module.exports = {
  data: { pagination: { data: "l", size: 1, alias: "n" }, l: [1, 2], permalink: (d) => `p${d.n}.txt` },
  render(d) {
    this.css(`p${d.n}{}`);
    return this.page.url + "|" + this.getBundle("css");
  },
};
