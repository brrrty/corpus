export default function (c) {
  c.addCollection('posts', (api) => api.getAll().filter((p) => p.data.post));
  // The pages before and after this one, when they are of the same series.
  c.addFilter('near', (list, url) => {
    const i = list.findIndex((p) => p.url === url);
    const series = list[i].data.series;
    return [list[i - 1], list[i + 1]].filter((p) => p && p.data.series === series).map((p) => p.url).join();
  });
  return { dir: { input: 'src' } };
}
