const o = { a: 1 };
function hide(v) {
  Object.defineProperty(o, "own", { value: v, configurable: true });
  return "";
}
module.exports = { o, hide, get: () => o };
