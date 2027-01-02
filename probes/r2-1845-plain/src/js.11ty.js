module.exports = class {
  data() { return { date: new Date("2020-01-02T00:00:00Z"), tags: "t", layout: "l.njk" }; }
  render(data) { return Object.keys(data.page).join(",") + " " + data.page.outputPath + " " + typeof data.page.rawInput; }
};
