module.exports = (c) => {
c.addFilter("f", (l)=>[...l].sort((a,b)=>b.date-a.date));
return { dir: { input: 'src', output: '_site' } };
};
