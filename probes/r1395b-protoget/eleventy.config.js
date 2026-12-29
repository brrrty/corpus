class C{#n=1; get v(){return this.#n;} up(){this.#n++;}} const w=new C();
module.exports = (c) => {
c.addFilter('w',()=>w); c.addShortcode('up',()=>{w.up();return '';});
return { dir: { input: 'src' } };
};
