const w=['a']; const load=()=>import('@11ty/eleventy');
module.exports = (c) => {
return load().then(({EleventyRenderPlugin})=>{ c.addPlugin(EleventyRenderPlugin); c.addFilter('w',()=>w); c.addShortcode('add',()=>{w.push('b');return '';}); return { dir: { input: 'src' } }; });
return { dir: { input: 'src' } };
};
