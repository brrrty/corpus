export default function (c) {
  c.addCollection('o', (a) => { const o = a.getFilteredByGlob('posts/*.md').map((p) => ({ name: p.fileSlug, post: p })); o.want = a.getFilteredByGlob('posts/*.md').map((p) => ({ name: p.fileSlug })); o.posts = a.getFilteredByGlob('posts/*.md'); return o; });
  c.addFilter('f', (d) => { d.setFullYear(2030); return d.getFullYear(); });
}
