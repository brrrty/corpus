const w={s:new Set(['a'])};
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('add',()=>{w.s.add('b');return '';});
return { dir: { input: 'src' } };
};
