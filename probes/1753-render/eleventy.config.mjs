import { EleventyRenderPlugin } from "@11ty/eleventy";
export default (c) => { c.addPlugin(EleventyRenderPlugin); c.addBundle("css"); };
