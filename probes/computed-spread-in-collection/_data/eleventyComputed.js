export default {
  total: (data) => (data.collections?.copies ?? []).length,
};
