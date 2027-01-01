---
t: '*x*'
---
{{ t | renderContent: 'md' }}

{% renderTemplate 'liquid' %}{{ '*in*' | renderContent: 'md' }}{% endrenderTemplate %}
