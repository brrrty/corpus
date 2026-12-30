module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.addDateParsing && c.addDateParsing(() => new Date(Date.UTC(2001, 0, 1)));
  });
};
