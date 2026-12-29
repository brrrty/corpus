module.exports = class {
  data() { return { permalink: "/x.html" }; }
  async render() { return "r:" + (await this.renderTransforms(['a','b'])); }
};
