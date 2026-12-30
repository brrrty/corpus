module.exports = (c) => {
c.addFilter('f',(l)=>{ class M extends Map{}; const m=new M(); m.set('q',1); return {m, n:l.length}; });
return { dir: { input: 'src', output: '_site' } };
};
