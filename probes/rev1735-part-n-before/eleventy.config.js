export default (c) => { c.addCollection('o', (a) => { const l = a.getFilteredByGlob('posts/*.md'); l.part = l.slice(1); return l; }); };
