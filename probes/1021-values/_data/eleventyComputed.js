export default {
  total: (data) => (data.collections?.copies ?? []).length,
  nest: { a: (data) => (data.collections?.copies ?? []).length, b: "plain" },
  str: "n={{ collections.copies.length }}",
  fm: (data) => (data.collections?.copies ?? []).length,
};
