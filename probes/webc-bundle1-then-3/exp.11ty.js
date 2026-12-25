module.exports = class {
  render() { return `<style></style>[${this.getBundle("css")}]`; }
};
module.exports.bundle = { css: "z{}" };
