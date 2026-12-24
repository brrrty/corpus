module.exports = async () => {
  await new Promise((r) => setTimeout(r, 30));
  return { a: 1 };
};
