export default function (c) {
  c.addCollection('o', (a) => { const list = a.getFilteredByGlob('posts/*.md').map((p) => ({ name: p.fileSlug, post: p })); const o = { list }; o.want = a.getFilteredByGlob('posts/*.md').map((p) => ({ name: p.fileSlug })); o.posts = a.getFilteredByGlob('posts/*.md'); return o; });
  c.addFilter('f', (x) => { x.seen = (x.seen || 0) + 1; return x.seen; });
}
