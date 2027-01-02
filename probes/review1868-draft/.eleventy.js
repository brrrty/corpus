class Library { constructor(){this.code=true;this.amended=0}
 set(){return this} disable(r){if(r==="code")this.code=false;return this}
 render(t){const g=this.code&&/^ {4}/.test(t)?"pre":"p";return `<${g}>${t.trim()} ${this.amended}</${g}>\n`}}
const library=new Library();
module.exports=(c)=>{c.setLibrary("md",library);c.amendLibrary("md",(m)=>{m.amended++});
c.addFilter("markdown",(t)=>library.render(t));
c.addTemplate("m.md", "text\n", { draft: true }); c.addPreprocessor("d", "*", (data) => { if (data.draft) return false; });
};
