import get from "../../lib/photo-data.js";
const inG = (d) => d.page.filePathStem.match(/^\/pages\/galleries\/[^/]+/) && !d.page.filePathStem.endsWith("/index");
const inP = (d) => d.page.filePathStem.match(/^\/collections\/photos\/[^/]+\/index/);
export const origin = (d) => inG(d) ? get(d.page.fileSlug) : inP(d) ? get(d.page.filePathStem.replace(/^\/collections\/photos\/([^/]+)\/index$/, "$1")) : null;
export const date = (d) => inG(d) ? get(d.page.fileSlug).data.date : d.date;
export const interestingness = (d) => inG(d) ? get(d.page.fileSlug).interestingness || 0 : 0;
export const permalink = (d) => inP(d) ? false : d.permalink;
