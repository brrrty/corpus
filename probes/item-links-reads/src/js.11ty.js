module.exports = { data: { permalink: "/js.txt" }, render({ collections: { posts } }) {
  const d = posts[0].data;
  const { nextPost } = d, copy = { ...d };
  return [nextPost.data.title, copy.nextPost === nextPost, Object.entries(d).filter(([k]) => k === "nextPost").map(([, v]) => v.data.title), Object.values(d).includes(nextPost), structuredCloneable(d)].join();
} };
function structuredCloneable(d) { return JSON.stringify(Object.keys(d).filter((k) => /Post|near|^w$/.test(k))); }
