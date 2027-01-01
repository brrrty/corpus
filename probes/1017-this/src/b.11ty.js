let seen;
module.exports = {
  data: {
    l: [1],
    pagination: {
      data: "l", size: 1,
      before: function (d) { seen = Object.keys(this || {}).join(" "); return d; },
    },
    permalink: "before.txt",
  },
  render() { return seen + "\n"; },
};
