---
permalink: "{% if d.none %}wrong{% else %}right{% endif %}/index.html"
eleventyComputed:
  c: "{% if d.zero %}T{% else %}F{% endif %}{{ d.none | default: 7 }}"
---
# {{ c }} {% if d.zero %}T{% else %}F{% endif %}
