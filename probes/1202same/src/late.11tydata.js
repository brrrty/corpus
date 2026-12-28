module.exports = { eleventyComputed: {
  arr: (d) => (d.collections.posts.length > 900 ? [] : d.arr),
  obj: (d) => (d.collections.posts.length > 900 ? {} : d.obj),
  copy: (d) => (d.collections.posts.length > 900 ? [] : [...d.copy]),
  after: "{{ arr }}/{{ copy }}/{{ collections.posts.length }}",
} };
