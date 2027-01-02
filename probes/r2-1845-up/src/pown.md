---
date: 2020-01-07
list: [x, y]
tags: t
page:
  mine: 1
pagination:
  data: list
  size: 1
---
{{ page | keynames }} {% for i in collections.u %}{{ i.url }}|{{ i.outputPath }}|{{ i.data.page | jsond }} {% endfor %}
