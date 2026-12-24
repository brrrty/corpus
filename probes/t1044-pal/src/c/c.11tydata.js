module.exports = async () => {
  await new Promise((r) => setTimeout(r, 30));
  return { c: 1 };
};
