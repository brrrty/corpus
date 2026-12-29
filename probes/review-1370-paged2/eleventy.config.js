export default function (config) {
  config.addCollection("copies", async (api) => {
    const list = api.getFilteredByGlob("posts/*");
    await new Promise((r) => setTimeout(r, 10));
    return list.map((item) => {
      const { collections, ...rest } = item.data;
      return { url: item.url, data: { ...item.data }, rest, seen: [typeof collections, typeof item.data.total, item.data.total === "", item.data.total ?? "nullish"].join(",") };
    });
  });
  config.addFilter("shape", (v) => `${typeof v}:${JSON.stringify(v)}`);
}
