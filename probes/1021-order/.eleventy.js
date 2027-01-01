const mine = ["before", "z", "dbl", "tpl", "after", "list", "glob", "cascade", "deep"];
module.exports = function (config) {
  config.addCollection("copies", (api) =>
    api.getFilteredByGlob("posts/*.md").map((item) => {
      const data = { ...item.data };
      return {
        url: item.url,
        data,
        keys: Object.keys(data).filter((k) => mine.includes(k)).join(),
        all: mine.map((k) => `${k}=${JSON.stringify(data[k])}`).join(" "),
        direct: mine.map((k) => `${k}=${JSON.stringify(item.data[k])}`).join(" "),
      };
    }),
  );
};
