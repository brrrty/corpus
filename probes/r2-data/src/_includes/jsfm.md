---js
{layout:"base.html",kind:"k",eleventyComputed:{up:(d)=>d.kind+d.title}}
---
## Hi

<p @text="up"></p>

<div @raw="content" webc:nokeep></div>
