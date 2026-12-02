import re,json,glob,os,sys
slug=lambda n:re.sub(r'^-|-$','',re.sub(r'[^a-z0-9]+','-',n.lower().replace('&','and')))
n=0;errs=[]
for f in sorted(glob.glob('/home/claude/courses_src/b*.txt')):
    lang=f.split('.')[-2] if f.count('.')>1 else 'en'
    OUT=f'/home/claude/azprep/courses/{lang}';os.makedirs(OUT,exist_ok=True)
    for blk in ('\n'+open(f,encoding='utf8').read()).split('\n@@ ')[1:]:
        name,rest=blk.split('\n',1);name=name.strip()
        secs=re.split(r'^## (guide|cards|quiz)\s*$',rest,flags=re.M)
        d={}
        for i in range(1,len(secs),2):d[secs[i]]=secs[i+1].strip()
        cards=[]
        for l in d.get('cards','').splitlines():
            if '::' in l:q,a=l.split('::',1);cards.append({'q':q.strip(),'a':a.strip()})
        quiz=[]
        for l in d.get('quiz','').splitlines():
            if not l.strip():continue
            main,why=(l.split('||',1)+[''])[:2]
            p=[x.strip() for x in main.split(' | ')]
            q,opts=p[0],p[1:];ans=[i for i,o in enumerate(opts) if o.startswith('*')]
            if len(ans)!=1 or len(opts)<3:errs.append((name,l[:60]));continue
            quiz.append({'q':q,'options':[o.lstrip('*').strip() for o in opts],'answer':ans[0],'why':why.strip()})
        g=d.get('guide','')
        if len(cards)<8 or len(quiz)<5 or len(g)<800:errs.append((lang,name,'short',len(cards),len(quiz),len(g)))
        json.dump({'subject':name,'guide':g,'cards':cards,'quiz':quiz},open(f'{OUT}/{slug(name)}.json','w',encoding='utf8'),ensure_ascii=False)
        n+=1
print('compiled',n,'errors',errs)
for l in ('en','ru','az'):
    p=f'/home/claude/azprep/courses/{l}'
    print(l,len(os.listdir(p)) if os.path.isdir(p) else 0)
