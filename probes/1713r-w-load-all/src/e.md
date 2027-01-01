{% capture x %}
```markdown
---
title: Hi
b: true
---

# Hi
```
{% endcapture %}{{ x | md }}
