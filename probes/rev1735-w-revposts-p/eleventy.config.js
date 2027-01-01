export default function (c) {
  c.addCollection('o', (a) => { const list = a.getFilteredByGlob('posts/*.md').map((p) => ({ name: p.fileSlug, post: p })); const o = { list }; o.want = a.getFilteredByGlob('posts/*.md').map((p) => ({ name: p.fileSlug })); o.posts = a.getFilteredByGlob('posts/*.md'); return o; });
  c.addFilter('f', (l) => l.reverse().map((x) => x.name || x.url).join());
}
