const show = (d, k) => `${k}: in=${k in d} type=${typeof d[k]} json=${JSON.stringify(d[k])}`;
export default function (config) {
  config.addCollection("copies", (api) =>
    api.getFilteredByGlob("posts/*.md").map((item) => {
      const data = { ...item.data };
      return {
        url: item.url,
        data,
        seen: ["total", "nest", "str", "fm"].map((k) => show(data, k)).join("; "),
        keys: Object.keys(data).filter((k) => ["total", "nest", "str", "fm"].includes(k)).join(),
      };
    }),
  );
}
