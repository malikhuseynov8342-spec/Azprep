"""Compiles the Academy sources into /academy/catalog.json and /academy/lessons/<id>.json, and prints a coverage report."""
import os, re, json, html, glob, importlib.util, sys
SRC = '/home/claude/satchel/academy_src'
OUT = '/home/claude/azprep/academy'
LANGS = ['en', 'ru', 'az']

def mod(name):
    spec = importlib.util.spec_from_file_location(name, f'{SRC}/{name}.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
def tri(s):
    p = s.split('|');
    if len(p) != 3: raise ValueError('need 3 languages: ' + s)
    return dict(zip(LANGS, [x.strip() for x in p]))
def slug(s, n=48):
    s = s.lower().replace('’', '').replace("'", '')
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:n].rstrip('-')

# ---------------- lessons ----------------
INLINE = [(re.compile(r'\[([^\]]+)\]\((https?://[^)\s]+)\)'), r'<a href="\2" target="_blank" rel="noopener">\1</a>'), (re.compile(r'\*\*(.+?)\*\*'), r'<b>\1</b>'), (re.compile(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)'), r'<i>\1</i>'), (re.compile(r'`(.+?)`'), r'<code>\1</code>'), (re.compile(r'\^\{(.+?)\}'), r'<sup>\1</sup>'), (re.compile(r'_\{(.+?)\}'), r'<sub>\1</sub>')]
def inl(t):
    t = html.escape(t, quote=False)
    for r, s in INLINE: t = r.sub(s, t)
    return t
def block(lines):
    out, para, lst, lt, dl = [], [], [], None, []
    def flush():
        nonlocal para, lst, lt, dl
        if para: out.append('<p>' + ' '.join(inl(x) for x in para) + '</p>'); para = []
        if lst: out.append(f'<{lt}>' + ''.join(f'<li>{inl(x)}</li>' for x in lst) + f'</{lt}>'); lst = []; lt = None
        if dl: out.append('<dl>' + ''.join(f'<dt>{inl(a)}</dt><dd>{inl(b)}</dd>' for a, b in dl) + '</dl>'); dl = []
    for ln in lines:
        s = ln.rstrip()
        if not s.strip(): flush(); continue
        st = s.strip()
        if st.startswith('<'): flush(); out.append(st); continue
        if st.startswith('$$'):
            flush(); body = st[2:].strip(); cap = ''
            if '||' in body: body, cap = [x.strip() for x in body.split('||', 1)]
            out.append(f'<div class="fx">{inl(body)}{f"<small>{inl(cap)}</small>" if cap else ""}</div>'); continue
        if st.startswith('> '): flush(); out.append(f'<p class="tip">{inl(st[2:])}</p>'); continue
        m = re.match(r'^(-|\d+\.)\s+(.*)$', st)
        if m:
            kind = 'ul' if m.group(1) == '-' else 'ol'
            if para or dl or (lst and lt != kind): flush()
            lt = kind; lst.append(m.group(2)); continue
        if ' :: ' in st and not st.startswith('|'):
            if para or lst: flush()
            a, b = st.split(' :: ', 1); dl.append((a, b)); continue
        if lst or dl: flush()
        para.append(st)
    flush(); return ''.join(out)
def qa(lines):
    items, cur = [], None
    for ln in lines:
        s = ln.strip()
        if not s: continue
        if ' :: ' in s:
            q, a = s.split(' :: ', 1); cur = {'q': inl(q), 'a': block([a])}; items.append(cur)
        elif cur: cur['a'] += block([s])
    return items
def mcq(lines):
    qs = []
    for ln in lines:
        s = ln.strip()
        if not s or '|' not in s: continue
        why = ''
        if '||' in s: s, why = [x.strip() for x in s.split('||', 1)]
        p = [x.strip() for x in s.split(' | ')]
        q, opts = p[0], p[1:]; c = next(i for i, o in enumerate(opts) if o.startswith('*'))
        opts = [o.lstrip('*').strip() for o in opts]
        qs.append({'q': inl(q), 'o': [inl(o) for o in opts], 'c': c, 'w': inl(why)})
    return qs
def lesson_lang(path):
    txt = open(path, encoding='utf8').read().split('\n'); meta, secs, cur = {}, {}, None
    for ln in txt:
        if ln.startswith('@') and cur is None:
            k, _, v = ln[1:].partition(' '); meta[k] = v.strip(); continue
        m = re.match(r'^##\s+([a-z]+)\s*$', ln)
        if m: cur = m.group(1); secs[cur] = []; continue
        if cur: secs[cur].append(ln)
    c = {'title': meta.get('title', ''), 's': {}}
    for k, v in secs.items():
        if k in ('practice', 'written'): c[k] = qa(v)
        elif k == 'mcq': c['mcq'] = mcq(v)
        elif k == 'assessment': c['assess'] = mcq(v)
        else: c['s'][k] = block(v)
    return meta, c

# ---------------- school ----------------
A, B = mod('school_az_a'), mod('school_az_b')
SUBJ = A.SUBJ; G = dict(A.G); G.update(B.G)
ORDER = ['dim', 'lang', 'lit', 'math', 'phys', 'chem', 'bio', 'geog', 'azhist', 'hist', 'eng', 'inf', 'life', 'econ', 'civ', 'tech', 'art', 'music', 'def', 'pe']
lesson_files = {}
for f in glob.glob(f'{SRC}/lessons/*.md'):
    base = os.path.basename(f)[:-3]; tid, lg = base.rsplit('.', 1); lesson_files.setdefault(tid, {})[lg] = f
school = {'az': {'grades': []}}
all_topic_ids = set(); topics_total = 0
for g in sorted(G):
    subs = []
    for sk in sorted(G[g], key=lambda k: ORDER.index(k) if k in ORDER else 99):
        sid = f'az{g}-{sk}'; chs = []
        for ch_t, tps in G[g][sk]:
            cid = f'{sid}-{slug(tri(ch_t)["en"], 30)}'; tl = []
            for tp in tps:
                t = tri(tp); tid = f'{sid}-{slug(t["en"])}'
                while tid in all_topic_ids: tid += 'x'
                all_topic_ids.add(tid); node = {'id': tid, 't': t}
                if tid in lesson_files: node['l'] = 1
                tl.append(node); topics_total += 1
            chs.append({'id': cid, 't': tri(ch_t), 'tp': tl})
        subs.append({'id': sid, 's': sk, 't': tri(SUBJ[sk]), 'ch': chs})
    school['az']['grades'].append({'g': g, 'subjects': subs})

# ---------------- university ----------------
U = mod('uni')
modules = {}
for mid, (t, tps) in U.MOD.items():
    tl = []
    for tp in tps:
        tt = tri(tp); tid = f'm-{mid}-{slug(tt["en"])}'
        while tid in all_topic_ids: tid += 'x'
        all_topic_ids.add(tid); node = {'id': tid, 't': tt}
        if tid in lesson_files: node['l'] = 1
        tl.append(node)
    modules[mid] = {'t': tri(t), 'tp': tl}
NOTE_PART = tri('Year 1 is the shared faculty foundation. Major-specific modules for later years are being added.|1 курс — общая подготовка факультета. Профильные модули старших курсов добавляются.|1-ci kurs fakültənin ümumi əsas hazırlığıdır. Yuxarı kursların ixtisas modulları əlavə olunur.')
NOTE_MA = tri('Shared research training. Specialised master’s modules for this major are being added.|Общая исследовательская подготовка. Профильные модули магистратуры добавляются.|Ümumi tədqiqat hazırlığı. Bu ixtisas üzrə magistratura modulları əlavə olunur.')
PHD = {'years': [{'y': 1, 'label': tri('Research training|Исследовательская подготовка|Tədqiqat hazırlığı'), 'core': ['resmeth', 'litrev', 'acwrite'], 'opt': ['stats1']}, {'y': 2, 'label': tri('Dissertation and publication|Диссертация и публикации|Dissertasiya və nəşrlər'), 'core': ['thesis', 'pubs'], 'opt': []}],
       'note': tri('Doctoral study is research-led: these modules cover the shared research skills; the dissertation topic is chosen with a supervisor.|Докторантура строится на исследовании: модули дают общие исследовательские навыки, тема диссертации выбирается с научным руководителем.|Doktorantura tədqiqata əsaslanır: bu modullar ümumi tədqiqat bacarıqlarını əhatə edir, dissertasiya mövzusu elmi rəhbərlə seçilir.')}
faculties = []
for fac in U.FAC:
    fid, ft, ic, found, majors = fac
    ms = []
    for mj in majors:
        mid, mt, syn = mj[0], mj[1], mj[2]; extra = mj[3] if len(mj) > 3 else []
        if mid in U.FULL:
            F = U.FULL[mid]; deg = {}
            deg['ba'] = {'years': [{'y': i + 1, 'core': c, 'opt': o} for i, (c, o) in enumerate(F['ba'])]}
            if 'ba_label' in F: deg['ba']['note'] = tri(F['ba_label'])
            if 'ma' in F: deg['ma'] = {'years': [{'y': i + 1, 'core': c, 'opt': o} for i, (c, o) in enumerate(F['ma'])]}
            else: deg['ma'] = {'years': [{'y': 1, 'core': ['resmeth', 'litrev'], 'opt': ['stats1']}, {'y': 2, 'core': ['thesis'], 'opt': []}], 'note': NOTE_MA}
        else:
            deg = {'ba': {'years': [{'y': 1, 'core': found + [x for x in extra if x not in found], 'opt': []}], 'note': NOTE_PART},
                   'ma': {'years': [{'y': 1, 'core': ['resmeth', 'litrev'], 'opt': ['stats1', 'ethics']}, {'y': 2, 'core': ['thesis'], 'opt': []}], 'note': NOTE_MA}}
        deg['phd'] = PHD
        for d in deg.values():
            for y in d['years']:
                for m in y['core'] + y['opt']: assert m in modules, (mid, m)
        ms.append({'id': mid, 't': tri(mt), 'syn': syn, 'deg': deg})
    faculties.append({'id': fid, 't': tri(ft), 'ic': ic, 'majors': ms})

curricula = {'az': {'name': tri('Azerbaijan national|Национальная программа (Азербайджан)|Azərbaycan milli kurikulumu'),
                    'note': tri('General secondary education, grades 1–11. Lessons in Azerbaijani, Russian and English.|Общее среднее образование, 1–11 классы. Уроки на азербайджанском, русском и английском.|Ümumi orta təhsil, 1–11-ci siniflər. Dərslər Azərbaycan, rus və ingilis dillərində.'),
                    'version': tri('AzPrep edition 2026.1|Редакция AzPrep 2026.1|AzPrep nəşri 2026.1')}}
cat = {'v': 1, 'curricula': curricula, 'school': school, 'uni': {'faculties': faculties, 'modules': modules}}

# ---------------- write ----------------
os.makedirs(f'{OUT}/lessons', exist_ok=True)
for f in glob.glob(f'{OUT}/lessons/*.json'): os.remove(f)
nles = 0
for tid, langs in lesson_files.items():
    if tid not in all_topic_ids: print('!! lesson for unknown topic', tid); continue
    L = {'id': tid, 'c': {}, 'level': {}}
    for lg, path in langs.items():
        meta, c = lesson_lang(path); L['c'][lg] = c; L['level'][lg] = meta.get('level', '')
        if meta.get('ver'): L.setdefault('ver', {})[lg] = meta['ver']
    json.dump(L, open(f'{OUT}/lessons/{tid}.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); nles += 1
json.dump(cat, open(f'{OUT}/catalog.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
uni_topics = sum(len(m['tp']) for m in modules.values())
progress = {'school_topics': topics_total, 'uni_modules': len(modules), 'uni_topics': uni_topics, 'majors': sum(len(f['majors']) for f in faculties), 'lessons': nles,
            'lessons_by_lang': {lg: sum(1 for v in lesson_files.values() if lg in v) for lg in LANGS}, 'lesson_ids': sorted(lesson_files)}
json.dump(progress, open(f'{SRC}/progress.json', 'w'), indent=1)
print(json.dumps({k: v for k, v in progress.items() if k != 'lesson_ids'}), 'catalog KB', os.path.getsize(f'{OUT}/catalog.json') // 1024)
if '--ids' in sys.argv:
    for x in sys.argv[2:]: print([i for i in sorted(all_topic_ids) if x in i])
