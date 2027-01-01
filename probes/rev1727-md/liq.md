---
templateEngineOverride: liquid,md
---
{% css %}a{}{% endcss %}
<div>{% getBundle "css" %}</div>

text{% getBundle "css" %}text and {% getBundle "css", "a,b" %}
