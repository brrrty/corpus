export default function (config) {
  config.addCollection("copies", (api) =>
    api.getFilteredByGlob("posts/*.md").map((item) => ({
      url: item.url,
      data: { ...item.data },
    })),
  );
}
