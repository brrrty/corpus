{% for p in collections.all %}{% if p.url == "/a/" %}{{ p.templateContent }}{% endif %}{% endfor %}

```markdown
---
title: x
---
# Hi
```
