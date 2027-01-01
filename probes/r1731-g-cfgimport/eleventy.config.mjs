import d from "./posts/posts.11tydata.mjs"; export default (c) => { c.addCollection("g", (api) => api.getAll().map(p=>p.inputPath)); };
