const list = [{ a: 1 }];
const o = { a: 1 };
function hide(v) {
  Object.defineProperty(list, "label", { value: v, configurable: true });
  Object.defineProperty(list[0], "hid", { value: v, configurable: true });
  Object.defineProperty(o, "own", { value: v, configurable: true });
  return "";
}
module.exports = { list, o, hide, get: () => o };
