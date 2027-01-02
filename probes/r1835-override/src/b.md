---
templateEngineOverride: njk,md
eleventyComputed:
  k: "{% renderFile './src/_includes/g.njk', {v: 1} %}"
---
{{ k | safe }}