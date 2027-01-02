import os,re,sys
# Counts files where a Markdown fence holds another fence: what the class of a code block depends on.
site=sys.argv[1]; root=sys.argv[2]; n=0; first=''
for d,ds,fs in os.walk(root):
    ds[:]=[x for x in ds if x not in('.git','node_modules')]
    for f in fs:
        if not f.endswith(('.md','.njk','.liquid','.html','.markdown','.mdx','.hbs','.webc')): continue
        p=os.path.join(d,f)
        if os.path.islink(p): continue
        try: lines=open(p,encoding='utf8',errors='replace').read().splitlines()
        except OSError: continue
        open_=None; hit=False
        for l in lines:
            m=re.match(r'^[\s>*-]*(`{3,}|~{3,})\s*([^\s`]*)',l)
            if open_ is None:
                if m: open_=(m[1][0],len(m[1]),m[2].split('/')[0].lower())
                elif re.search(r'\{%-?\s*highlight\s+["\']?(md|markdown)\b',l): open_=('%',0,'md')
            elif open_[0]=='%':
                if 'endhighlight' in l: open_=None
                elif m: hit=True
            elif m and m[1][0]==open_[0] and len(m[1])>=open_[1] and not m[2]: open_=None
            elif m and open_[2] in('md','markdown','diff-md','diff-markdown'): hit=True
        if hit: n+=1; first=first or os.path.relpath(p,root)
print(f'NESTED {site} {n} {first}' if n else f'NONE {site}')
