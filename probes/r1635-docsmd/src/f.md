---
permalink: /f.xml
---
<div>
{%- for site in ['x','y'] | reverse %}
{% include "card.njk" %}
{%- endfor %}
</div>
END
