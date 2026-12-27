module.exports = (data) => {
  Object.setPrototypeOf(data.collections, { foo: data.page.url });
  return "x";
};
